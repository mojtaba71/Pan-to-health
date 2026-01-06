import { useState, useMemo } from 'react';
import type { Station } from '../types/station';

interface UseStationFilterReturn {
  filteredStations: Station[];
  selectedCity: string;
  cities: string[];
  setSelectedCity: (city: string) => void;
}

export const useStationFilter = (stations: Station[]): UseStationFilterReturn => {
  const [selectedCity, setSelectedCity] = useState('');

  const cities = useMemo(() => {
    const citySet = new Set(stations.map(station => station.city));
    return Array.from(citySet);
  }, [stations]);

  const filteredStations = useMemo(() => {
    if (!selectedCity) {
      return stations;
    }
    return stations.filter(station => station.city === selectedCity);
  }, [stations, selectedCity]);

  return {
    filteredStations,
    selectedCity,
    cities,
    setSelectedCity,
  };
};
