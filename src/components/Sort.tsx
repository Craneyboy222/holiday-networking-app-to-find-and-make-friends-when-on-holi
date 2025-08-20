import React from 'react';
import { Select, MenuItem, FormControl, InputLabel } from '@mui/material';

interface SortProps {
  options: string[];
  onSortChange: (selectedOption: string) => void;
}

export const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  const handleChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    onSortChange(event.target.value as string);
  };

  return (
    <FormControl fullWidth>
      <InputLabel id="sort-label">Sort By</InputLabel>
      <Select labelId="sort-label" onChange={handleChange} aria-label="Sort Options">
        {options.map(option => (
          <MenuItem key={option} value={option} aria-label={`Sort by ${option}`}>{option}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};