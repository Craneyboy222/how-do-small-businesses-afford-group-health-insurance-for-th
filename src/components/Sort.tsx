import React from 'react';

interface SortProps {
  options: { label: string; value: string }[];
  onSortChange: (value: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  return (
    <select onChange={(e) => onSortChange(e.target.value)} className="p-2 border">
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Sort;