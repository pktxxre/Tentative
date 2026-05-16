'use client';

import { useState } from 'react';

interface StarPickerProps {
  value: number;
  onChange: (n: number) => void;
}

export default function StarPicker({ value, onChange }: StarPickerProps) {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => {
        const starValue = i + 1;
        const isActive = hovered ? starValue <= hovered : starValue <= value;
        return (
          <button
            key={i}
            type="button"
            onClick={() => onChange(starValue)}
            onMouseEnter={() => setHovered(starValue)}
            onMouseLeave={() => setHovered(0)}
            className={`text-3xl transition-colors ${isActive ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400`}
          >
            {isActive ? '★' : '☆'}
          </button>
        );
      })}
    </div>
  );
}
