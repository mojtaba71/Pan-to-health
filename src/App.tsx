import { useState } from 'react';
import { MapWrapper } from './components/MapWrapper';
import { StationsList } from './components/StationsList';
import { CityFilter } from './components/CityFilter';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { useStations } from './hooks/useStations';
import { useStationFilter } from './hooks/useStationFilter';
import type { Station } from './types/station';

function App() {
  const { stations, isLoading, error } = useStations();
  const { filteredStations, selectedCity, cities, setSelectedCity } = useStationFilter(stations);
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);

  const handleStationClick = (station: Station) => {
    setSelectedStation(station);
  };

  const handleCityChange = (city: string) => {
    setSelectedCity(city);
    setSelectedStation(null);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage error={error} />;
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            German Train Stations
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Showing {filteredStations.length} of {stations.length} stations
          </p>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-80 bg-white shadow-md flex flex-col border-r border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <CityFilter
              cities={cities}
              selectedCity={selectedCity}
              onCityChange={handleCityChange}
            />
          </div>

          <div className="flex-1 overflow-hidden">
            <StationsList
              stations={filteredStations}
              selectedStation={selectedStation}
              onStationClick={handleStationClick}
            />
          </div>
        </aside>

        <main className="flex-1 relative">
          <MapWrapper
            stations={filteredStations}
            selectedStation={selectedStation}
            onMarkerClick={handleStationClick}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
