# Ride Sharing App Scaffold

A production-ready, mobile-first ride-sharing app scaffold built with Framework7 + React.

## Features

- **Map Integration**: Mapbox GL JS with clustering and bbox querying.
- **Search**: Autocomplete search with debounce and API integration.
- **Real-time**: WebSocket integration for driver updates.
- **State Management**: Zustand for global state.
- **Routing**: Framework7 routing for mobile-like navigation.
- **PWA Ready**: Configured with `vite-plugin-pwa`.

## Getting Started

### Prerequisites

- Node.js (v16+)
- Mapbox Access Token

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file from `.env.example` and add your keys:
   ```bash
   cp .env.example .env
   ```
   Update `VITE_MAPBOX_TOKEN` with your Mapbox token.

### Running Locally

```bash
npm run dev
```

### Building for Production

```bash
npm run build
```

## Project Structure

- `src/components`: UI components (Map, Search, etc.)
- `src/pages`: Application pages (MapPage, RideRequestPage, etc.)
- `src/services`: API and WebSocket services
- `src/store`: Zustand store
- `src/utils`: Helper functions

## Switching Map Provider

To switch from Mapbox to Leaflet:
1. Uninstall `mapbox-gl` and install `leaflet` + `react-leaflet`.
2. Update `src/components/MapView.jsx` to use `MapContainer` from `react-leaflet`.
3. Update `src/components/DriverMarker.jsx` to use `Marker` from `react-leaflet`.

## Testing

Run unit tests:

```bash
npm test
```
