import React from 'react';
import { Rating as MuiRating } from '@mui/material';

interface RatingProps {
  value: number;
  onChange: (newValue: number) => void;
}

export const Rating: React.FC<RatingProps> = ({ value, onChange }) => {
  const handleChange = (event: React.ChangeEvent<{}>, newValue: number | null) => {
    if (newValue !== null) {
      onChange(newValue);
    }
  };

  return (
    <MuiRating
      name="rating"
      value={value}
      onChange={handleChange}
      aria-label="Rating Component"
    />
  );
};