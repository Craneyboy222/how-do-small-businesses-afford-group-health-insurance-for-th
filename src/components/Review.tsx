import React from 'react';
import { useState } from 'react';
import clsx from 'clsx';

interface ReviewProps {
  totalStars: number;
  onSubmit: (rating: number) => void;
}

const Review: React.FC<ReviewProps> = ({ totalStars, onSubmit }) => {
  const [rating, setRating] = useState(0);

  const handleRating = (index: number) => {
    setRating(index);
    onSubmit(index);
  };

  return (
    <div className="flex space-x-1">
      {Array.from({ length: totalStars }, (_, index) => (
        <button
          key={index}
          onClick={() => handleRating(index + 1)}
          className={clsx('focus:outline-none', {
            'text-yellow-500': index < rating,
            'text-gray-400': index >= rating
          })}
          aria-label={`Rate ${index + 1} star`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Review;
