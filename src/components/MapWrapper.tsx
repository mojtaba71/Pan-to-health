import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Station } from '../types/station';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapWrapperProps {
  stations: Station[];
  selectedStation: Station | null;
  onMarkerClick: (station: Station) => void;
}

export const MapWrapper = ({ stations, selectedStation, onMarkerClick }: MapWrapperProps) => {
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    mapRef.current = L.map(containerRef.current, {
      center: [51.1657, 10.4515],
      zoom: 6,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(mapRef.current);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    stations.forEach(station => {
      const marker = L.marker([station.lat, station.lng])
        .addTo(mapRef.current!)
        .bindPopup(`
          <div class="text-sm">
            <h3 class="font-bold">${station.name}</h3>
            <p class="text-gray-600">${station.city}</p>
          </div>
        `)
        .on('click', () => onMarkerClick(station));

      markersRef.current.push(marker);
    });
  }, [stations, onMarkerClick]);

  useEffect(() => {
    if (!mapRef.current || !selectedStation) return;

    mapRef.current.setView([selectedStation.lat, selectedStation.lng], 13, {
      animate: true,
    });
  }, [selectedStation]);

  return <div ref={containerRef} className="h-full w-full" />;
};
