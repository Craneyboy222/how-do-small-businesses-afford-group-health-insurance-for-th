import React, { useState } from 'react';

interface DropdownProps {
  label: string;
  options: string[];
  onSelect: (option: string) => void;
}

const Dropdown: React.FC<DropdownProps> = ({ label, options, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (option: string) => {
    onSelect(option);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white border rounded px-4 py-2 hover:bg-gray-100"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {label}
      </button>
      {isOpen && (
        <ul className="absolute left-0 w-full mt-1 bg-white border rounded shadow">
          {options.map(option => (
            <li key={option}>
              <button
                onClick={() => handleSelect(option)}
                className="block px-4 py-2 text-left hover:bg-gray-100 w-full"
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
