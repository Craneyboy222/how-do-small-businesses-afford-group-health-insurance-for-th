import React from 'react';

interface RadioProps {
  name: string;
  options: { value: string; label: string }[];
  selectedValue: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const Radio: React.FC<RadioProps> = ({ name, options, selectedValue, onChange }) => (
  <div className="mb-4">
    {options.map(option => (
      <div key={option.value} className="flex items-center">
        <input
          id={`${name}-${option.value}`}
          name={name}
          type="radio"
          value={option.value}
          checked={selectedValue === option.value}
          onChange={onChange}
          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
        />
        <label htmlFor={`${name}-${option.value}`} className="ml-2 block text-sm text-gray-900">
          {option.label}
        </label>
      </div>
    ))}
  </div>
);

export default Radio;
