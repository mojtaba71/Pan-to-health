import { memo, useMemo } from 'react';

interface CityFilterProps {
  cities: string[];
  selectedCity: string;
  onCityChange: (city: string) => void;
}

export const CityFilter = memo(({ cities, selectedCity, onCityChange }: CityFilterProps) => {
  const sortedCities = useMemo(() => {
    return [...cities].sort((a, b) => a.localeCompare(b));
  }, [cities]);

  return (
    <div className="mb-4">
      <label htmlFor="city-filter" className="block text-sm font-medium text-gray-700 mb-2">
        Filter by City
      </label>
      <select
        id="city-filter"
        value={selectedCity}
        onChange={(e) => onCityChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
      >
        <option value="">All Cities</option>
        {sortedCities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </div>
  );
});

CityFilter.displayName = 'CityFilter';
