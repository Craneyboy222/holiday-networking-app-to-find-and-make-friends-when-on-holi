import React from 'react';
import { useForm } from 'react-hook-form';
import { TextField, Button, FormControl, InputLabel, Select, MenuItem } from '@material-ui/core';

interface FilterFormInputs {
  category: string;
  minPrice: number;
  maxPrice: number;
}

const FilterForm: React.FC = () => {
  const { register, handleSubmit } = useForm<FilterFormInputs>();

  const onSubmit = (data: FilterFormInputs) => {
    console.log('Filter criteria:', data);
    // Handle filter logic
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4">
      <FormControl variant="outlined" fullWidth margin="normal">
        <InputLabel>Category</InputLabel>
        <Select name="category" inputRef={register} label="Category">
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="electronics">Electronics</MenuItem>
          <MenuItem value="fashion">Fashion</MenuItem>
          <MenuItem value="home">Home</MenuItem>
        </Select>
      </FormControl>

      <TextField
        label="Min Price"
        name="minPrice"
        type="number"
        inputRef={register}
        variant="outlined"
        margin="normal"
        fullWidth
      />

      <TextField
        label="Max Price"
        name="maxPrice"
        type="number"
        inputRef={register}
        variant="outlined"
        margin="normal"
        fullWidth
      />

      <Button type="submit" variant="contained" color="primary" fullWidth>
        Apply Filters
      </Button>
    </form>
  );
};

export default FilterForm;