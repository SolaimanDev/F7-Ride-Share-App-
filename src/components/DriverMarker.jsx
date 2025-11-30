import React, { useEffect } from 'react';
import { Marker, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix for default marker icon
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const DriverMarker = ({ driver }) => {
  // Custom car icon could be used here
  // const carIcon = L.icon({ ... });

  return (
    <Marker position={[driver.location.lat, driver.location.lon]} />
  );
};

export default DriverMarker;
