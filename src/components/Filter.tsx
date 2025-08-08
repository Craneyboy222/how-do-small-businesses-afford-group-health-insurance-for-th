import React from 'react';

interface FilterProps {
  filters: string[];
  onFilterChange: (filter: string) => void;
}

const Filter: React.FC<FilterProps> = ({ filters, onFilterChange }) => {
  return (
    <div className="flex space-x-4">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className="p-2 border"
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default Filter;