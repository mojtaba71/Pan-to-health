import { memo } from 'react';
import type { Station } from '../types/station';

interface StationsListProps {
  stations: Station[];
  selectedStation: Station | null;
  onStationClick: (station: Station) => void;
}

const StationItem = memo(({
  station,
  isSelected,
  onClick
}: {
  station: Station;
  isSelected: boolean;
  onClick: () => void;
}) => (
  <li
    onClick={onClick}
    className={`
      px-4 py-3 cursor-pointer transition-colors duration-150 border-b border-gray-200
      hover:bg-blue-50
      ${isSelected ? 'bg-blue-100 border-l-4 border-l-blue-500' : ''}
    `}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onClick();
      }
    }}
  >
    <h3 className="font-semibold text-gray-900 text-sm">{station.name}</h3>
    <p className="text-xs text-gray-600 mt-1">{station.city}</p>
  </li>
));

StationItem.displayName = 'StationItem';

export const StationsList = memo(({
  stations,
  selectedStation,
  onStationClick
}: StationsListProps) => {
  if (stations.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p className="text-sm">No stations found</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-white">
      <ul className="divide-y divide-gray-200">
        {stations.map((station) => (
          <StationItem
            key={station.id}
            station={station}
            isSelected={selectedStation?.id === station.id}
            onClick={() => onStationClick(station)}
          />
        ))}
      </ul>
    </div>
  );
});

StationsList.displayName = 'StationsList';
