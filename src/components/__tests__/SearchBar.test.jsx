import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import SearchBar from '../SearchBar';
import api from '../../services/api';
import useStore from '../../store/useStore';

// Mock API
jest.mock('../../services/api', () => ({
  get: jest.fn(),
  interceptors: {
    request: { use: jest.fn() }
  }
}));
// Mock Store
jest.mock('../../store/useStore', () => jest.fn());

// Mock Framework7 components
jest.mock('framework7-react', () => ({
  Searchbar: ({ onInput, value, placeholder }) => (
    <input
      data-testid="search-input"
      value={value}
      onChange={onInput}
      placeholder={placeholder}
    />
  ),
  List: ({ children }) => <ul>{children}</ul>,
  ListItem: ({ title, onClick }) => (
    <li onClick={onClick} data-testid="search-result">
      {title}
    </li>
  ),
}), { virtual: true });

describe('SearchBar', () => {
  const mockSetMapCenter = jest.fn();
  const mockSetPickupLocation = jest.fn();

  beforeEach(() => {
    useStore.mockReturnValue({
      setMapCenter: mockSetMapCenter,
      setPickupLocation: mockSetPickupLocation,
    });
    api.get.mockClear();
  });

  it('renders search input', () => {
    render(<SearchBar />);
    expect(screen.getByTestId('search-input')).toBeInTheDocument();
  });

  it('searches and displays results', async () => {
    const mockResults = {
      data: {
        features: [
          {
            id: '1',
            place_name: 'Times Square, New York',
            geometry: { coordinates: [-73.9855, 40.7580] },
            properties: { label: 'Times Square' }
          }
        ]
      }
    };
    api.get.mockResolvedValue(mockResults);

    render(<SearchBar />);
    const input = screen.getByTestId('search-input');

    fireEvent.change(input, { target: { value: 'Times' } });

    await waitFor(() => {
      expect(api.get).toHaveBeenCalledWith(expect.stringContaining('Times'));
    });

    expect(screen.getByText('Times Square')).toBeInTheDocument();
  });

  it('selects a result', async () => {
    const mockResults = {
      data: {
        features: [
          {
            id: '1',
            place_name: 'Times Square, New York',
            geometry: { coordinates: [-73.9855, 40.7580] },
            properties: { label: 'Times Square' }
          }
        ]
      }
    };
    api.get.mockResolvedValue(mockResults);

    render(<SearchBar />);
    const input = screen.getByTestId('search-input');
    fireEvent.change(input, { target: { value: 'Times' } });

    await waitFor(() => {
      expect(screen.getByText('Times Square')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Times Square'));

    expect(mockSetMapCenter).toHaveBeenCalledWith([-73.9855, 40.7580]);
    expect(mockSetPickupLocation).toHaveBeenCalledWith({
      lat: 40.7580,
      lon: -73.9855,
      address: 'Times Square'
    });
  });
});
