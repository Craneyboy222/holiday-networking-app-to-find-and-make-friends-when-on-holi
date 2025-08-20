import React, { useState } from 'react';
import { Checkbox, FormControlLabel, FormGroup } from '@mui/material';

interface FilterProps {
  options: string[];
  onFilterChange: (selectedOptions: string[]) => void;
}

export const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const handleChange = (option: string) => {
    let updatedSelected = [...selected];
    if (selected.includes(option)) {
      updatedSelected = updatedSelected.filter(item => item !== option);
    } else {
      updatedSelected.push(option);
    }
    setSelected(updatedSelected);
    onFilterChange(updatedSelected);
  };

  return (
    <FormGroup aria-label="Filter Options">
      {options.map(option => (
        <FormControlLabel
          key={option}
          control={<Checkbox checked={selected.includes(option)} onChange={() => handleChange(option)} />}
          label={option}
          aria-label={`Filter by ${option}`}
        />
      ))}
    </FormGroup>
  );
};