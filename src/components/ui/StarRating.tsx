// ==================== STAR RATING COMPONENT ====================

import React from 'react';
import { Star, StarHalf } from 'lucide-react';
import { getStarRating } from '../../lib/utils';

interface StarRatingProps {
  rating: number;
  reviews?: number;
  size?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  reviews,
  size = 'md',
  showCount = true
}) => {
  const { filled, half, empty } = getStarRating(rating);
  
  const sizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };
  
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[...Array(filled)].map((_, i) => (
          <Star key={`filled-${i}`} className={`${sizes[size]} fill-yellow-400 text-yellow-400`} />
        ))}
        {half === 1 && <StarHalf className={`${sizes[size]} fill-yellow-400 text-yellow-400`} />}
        {[...Array(empty)].map((_, i) => (
          <Star key={`empty-${i}`} className={`${sizes[size]} text-gray-300`} />
        ))}
      </div>
      {showCount && reviews !== undefined && (
        <span className="text-sm text-gray-600 ml-1">({reviews})</span>
      )}
    </div>
  );
};
