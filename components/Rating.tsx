'use client';
import { useState } from 'react';

export default function Rating() {
  const [rating, setRating] = useState(0);

  return (
    <div>
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          onClick={() => setRating(star)}
          style={{ fontSize: '25px', cursor: 'pointer' }}
        >
          {star <= rating ? '⭐' : '☆'}
        </span>
      ))}
    </div>
  );
}
