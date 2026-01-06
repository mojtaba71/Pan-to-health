import { useState, useEffect } from 'react';
import type { Station } from '../types/station';
import { fetchStations } from '../services/api';

interface UseStationsReturn {
  stations: Station[];
  isLoading: boolean;
  error: Error | null;
}

export const useStations = (): UseStationsReturn => {
  const [stations, setStations] = useState<Station[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadStations = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchStations();

        if (isMounted) {
          setStations(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err : new Error('Failed to fetch stations'));
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadStations();

    return () => {
      isMounted = false;
    };
  }, []);

  return { stations, isLoading, error };
};
