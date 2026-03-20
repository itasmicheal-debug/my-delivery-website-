import React from 'react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

const containerStyle = { width: '100%', height: '100%' };

const mapOptions = {
  styles: [
    { "elementType": "geometry", "stylers": [{ "color": "#1e293b" }] },
    { "elementType": "labels.text.fill", "stylers": [{ "color": "#94a3b8" }] },
    { "elementType": "labels.text.stroke", "stylers": [{ "color": "#1e293b" }] },
    { "featureType": "landscape", "elementType": "geometry", "stylers": [{ "color": "#0f172a" }] },
    { "featureType": "road", "elementType": "geometry", "stylers": [{ "color": "#334155" }] },
    { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#020617" }] }
  ],
  disableDefaultUI: true, zoomControl: true,
};

const ShipmentMap = ({ location }) => {
  const { isLoaded } = useJsApiLoader({ id: 'admin-google-map', googleMapsApiKey: "YOUR_GOOGLE_MAPS_API_KEY" });

  if (!isLoaded) return <div className="map-placeholder">Loading Map...</div>;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={{ lat: location.lat, lng: location.lng }}
      zoom={10}
      options={mapOptions}
    >
      <Marker position={{ lat: location.lat, lng: location.lng }} title={location.name} />
    </GoogleMap>
  );
};

export default React.memo(ShipmentMap);
