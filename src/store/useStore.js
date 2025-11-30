import { create } from 'zustand';

const useStore = create((set) => ({
  // User State
  userLocation: null,
  setUserLocation: (location) => set({ userLocation: location }),

  // Map State
  mapCenter: [-74.006, 40.7128], // Default to NYC
  setMapCenter: (center) => set({ mapCenter: center }),
  mapZoom: 13,
  setMapZoom: (zoom) => set({ mapZoom: zoom }),

  // Drivers State
  drivers: [],
  setDrivers: (drivers) => set({ drivers }),
  updateDriverLocation: (driverId, location) =>
    set((state) => ({
      drivers: state.drivers.map((d) =>
        d.id === driverId ? { ...d, location } : d
      ),
    })),

  // Ride State
  rideStatus: 'idle', // idle, requesting, confirmed, on_trip, completed
  setRideStatus: (status) => set({ rideStatus: status }),
  pickupLocation: null,
  setPickupLocation: (location) => set({ pickupLocation: location }),
  destinationLocation: null,
  setDestinationLocation: (location) => set({ destinationLocation: location }),
  route: null,
  setRoute: (route) => set({ route }),
  fareEstimate: null,
  setFareEstimate: (estimate) => set({ fareEstimate: estimate }),

  // Search State
  searchResults: [],
  setSearchResults: (results) => set({ searchResults: results }),
}));

export default useStore;
