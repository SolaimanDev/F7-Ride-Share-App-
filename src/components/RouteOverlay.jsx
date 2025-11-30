import React, { useEffect } from 'react';
import { Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';

const RouteOverlay = ({ route }) => {
  const map = useMap();

  useEffect(() => {
    if (!route || !route.geometry || !route.geometry.coordinates) return;

    // Mapbox uses [lon, lat], Leaflet uses [lat, lon]
    const coordinates = route.geometry.coordinates.map(coord => [coord[1], coord[0]]);
    
    // Fit bounds
    const bounds = L.latLngBounds(coordinates);
    map.fitBounds(bounds, { padding: [50, 50] });

  }, [map, route]);

  if (!route || !route.geometry || !route.geometry.coordinates) return null;

  // Convert coordinates for Polyline
  const positions = route.geometry.coordinates.map(coord => [coord[1], coord[0]]);

  return (
    <Polyline 
      positions={positions}
      pathOptions={{ color: '#4285F4', weight: 5, lineCap: 'round', lineJoin: 'round' }}
    />
  );
};

export default RouteOverlay;
