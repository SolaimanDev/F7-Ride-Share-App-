import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, useMapEvents, useMap } from 'react-leaflet';
import useStore from '../store/useStore';
import DriverMarker from './DriverMarker';
import RouteOverlay from './RouteOverlay';
import api from '../services/api';

// Component to handle map events and state updates
const MapController = () => {
  const { 
    setMapCenter, 
    setMapZoom, 
    setUserLocation,
    mapCenter,
    mapZoom
  } = useStore();
  
  const map = useMap();

  useEffect(() => {
    map.setView(mapCenter, mapZoom);
  }, [mapCenter, mapZoom, map]);

  useEffect(() => {
    map.locate().on("locationfound", function (e) {
      setUserLocation({
        lat: e.latlng.lat,
        lon: e.latlng.lng
      });
      map.flyTo(e.latlng, map.getZoom());
    });
  }, [map, setUserLocation]);

  useMapEvents({
    moveend: () => {
      const center = map.getCenter();
      const zoom = map.getZoom();
      setMapCenter([center.lat, center.lng]); // Leaflet uses [lat, lng]
      setMapZoom(zoom);
      // fetchLandmarks(map.getBounds());
    },
  });

  return null;
};

const MapView = () => {
  const { 
    drivers,
    mapCenter,
    mapZoom,
    route
  } = useStore();

  return (
    <div className="map-view" style={{ width: '100%', height: '100%' }}>
      <MapContainer 
        center={mapCenter} 
        zoom={mapZoom} 
        style={{ width: '100%', height: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapController />
        
        {drivers.map(driver => (
          <DriverMarker key={driver.id} driver={driver} />
        ))}

        {route && <RouteOverlay route={route} />}
      </MapContainer>
    </div>
  );
};

export default MapView;
