import React from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  value: number;
  onChange: (value: number) => void;
}

const Rating: React.FC<RatingProps> = ({ value, onChange }) => {
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          className={`cursor-pointer ${star <= value ? 'text-yellow-500' : 'text-gray-300'}`}
          onClick={() => onChange(star)}
        />
      ))}
    </div>
  );
};

export default Rating;