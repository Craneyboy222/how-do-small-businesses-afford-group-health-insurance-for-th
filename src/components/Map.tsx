import React, { useEffect, useRef } from 'react';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 8, className = '' }) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mapRef.current) {
      const map = new google.maps.Map(mapRef.current, {
        center: { lat: latitude, lng: longitude },
        zoom,
      });
    }
  }, [latitude, longitude, zoom]);

  return <div ref={mapRef} className={`h-64 ${className}`} aria-label="Map" />;
};

export default Map;
