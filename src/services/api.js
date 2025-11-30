import axios from 'axios';
import dummyData from '../data/dummy.json';

const USE_MOCK = true; // Toggle this or use env var

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Mock Adapter Logic
if (USE_MOCK) {
  api.interceptors.request.use(async (config) => {
    console.log(`[Mock API] ${config.method.toUpperCase()} ${config.url}`);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    if (config.url.includes('/search')) {
      const query = config.url.split('q=')[1];
      const filtered = dummyData.searchResults.filter(p => 
        p.place_name.toLowerCase().includes(decodeURIComponent(query).toLowerCase())
      );
      throw {
        response: {
          data: { features: filtered },
          status: 200
        }
      };
    }

    if (config.url.includes('/layers/landmarks')) {
      // Return drivers as landmarks for now or just empty
      throw { response: { data: { features: [] }, status: 200 } };
    }

    if (config.url.includes('/route')) {
      throw { response: { data: dummyData.route }, status: 200 };
    }

    return config;
  });

  // Intercept errors to return mock data (since we threw it above)
  api.interceptors.response.use(
    response => response,
    error => {
      if (error.response && error.response.data) {
        return Promise.resolve(error.response);
      }
      return Promise.reject(error);
    }
  );
}

// Add API Key to requests
api.interceptors.request.use((config) => {
  const apiKey = import.meta.env.VITE_API_KEY;
  if (apiKey) {
    config.headers['X-API-KEY'] = apiKey;
  }
  return config;
});

export default api;
