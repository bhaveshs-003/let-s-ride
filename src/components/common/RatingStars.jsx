import React, { useState } from 'react';
import { Star } from 'lucide-react';

export const RatingStars = ({ 
  rating = 0, 
  onRate, 
  size = 'md',
  interactive = false 
}) => {
  const [hoverRating, setHoverRating] = useState(0);

  const sizes = {
    sm: 16,
    md: 24,
    lg: 32,
    xl: 40
  };

  const handleMouseEnter = (index) => {
    if (interactive) {
      setHoverRating(index);
    }
  };

  const handleMouseLeave = () => {
    if (interactive) {
      setHoverRating(0);
    }
  };

  const handleClick = (index) => {
    if (interactive && onRate) {
      onRate(index);
    }
  };

  const displayRating = interactive ? (hoverRating || rating) : rating;

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((index) => (
        <button
          key={index}
          type="button"
          disabled={!interactive}
          onClick={() => handleClick(index)}
          onMouseEnter={() => handleMouseEnter(index)}
          onMouseLeave={handleMouseLeave}
          className={`touch-target transition-transform ${
            interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'
          }`}
          aria-label={`Rate ${index} star${index > 1 ? 's' : ''}`}
        >
          <Star
            size={sizes[size]}
            className={`transition-colors ${
              index <= displayRating
                ? 'fill-accent-500 text-accent-500'
                : 'fill-none text-secondary-300'
            }`}
          />
        </button>
      ))}
      {rating > 0 && !interactive && (
        <span className="ml-2 text-sm font-medium text-secondary-700">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};
