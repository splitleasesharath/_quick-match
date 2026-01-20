'use client';

import React, { useEffect, useRef } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

interface GoogleMapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
}

export default function GoogleMap({
  latitude,
  longitude,
  zoom = 13,
}: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);

  useEffect(() => {
    const initMap = async () => {
      // TODO: Replace with your actual Google Maps API key
      const loader = new Loader({
        apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
        version: 'weekly',
      });

      try {
        const google = await loader.load();

        if (mapRef.current && !mapInstanceRef.current) {
          const mapOptions: google.maps.MapOptions = {
            center: { lat: latitude, lng: longitude },
            zoom: zoom,
            mapTypeControl: true,
            fullscreenControl: true,
            streetViewControl: false,
          };

          mapInstanceRef.current = new google.maps.Map(
            mapRef.current,
            mapOptions
          );

          // Add marker
          new google.maps.Marker({
            position: { lat: latitude, lng: longitude },
            map: mapInstanceRef.current,
          });
        } else if (mapInstanceRef.current) {
          // Update existing map
          mapInstanceRef.current.setCenter({ lat: latitude, lng: longitude });
          mapInstanceRef.current.setZoom(zoom);
        }
      } catch (error) {
        console.error('Error loading Google Maps:', error);
      }
    };

    initMap();
  }, [latitude, longitude, zoom]);

  return <div ref={mapRef} className="w-full h-full" />;
}
