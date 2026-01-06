import { describe, it, expect } from 'vitest';
import type { Station } from '../types/station';

const filterStationsByCity = (stations: Station[], city: string): Station[] => {
  if (!city) return stations;
  return stations.filter(station => station.city === city);
};

describe('Station filtering utilities', () => {
  const mockStations: Station[] = [
    { id: 1, name: 'Berlin Hbf', city: 'Berlin', lat: 52.5200, lng: 13.4050 },
    { id: 2, name: 'München Hbf', city: 'Munich', lat: 48.1351, lng: 11.5820 },
    { id: 3, name: 'Berlin Ostbahnhof', city: 'Berlin', lat: 52.5106, lng: 13.4346 },
  ];

  it('should return all stations when no city filter is applied', () => {
    const result = filterStationsByCity(mockStations, '');
    expect(result).toEqual(mockStations);
    expect(result.length).toBe(3);
  });

  it('should filter stations by city correctly', () => {
    const result = filterStationsByCity(mockStations, 'Berlin');
    expect(result.length).toBe(2);
    expect(result.every(s => s.city === 'Berlin')).toBe(true);
  });

  it('should return empty array for non-existent city', () => {
    const result = filterStationsByCity(mockStations, 'Hamburg');
    expect(result.length).toBe(0);
  });
});
