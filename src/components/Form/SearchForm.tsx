import React from 'react';
import { useForm } from 'react-hook-form';
import { TextField, Button } from '@material-ui/core';

interface SearchFormInputs {
  query: string;
}

const SearchForm: React.FC = () => {
  const { register, handleSubmit } = useForm<SearchFormInputs>();

  const onSubmit = (data: SearchFormInputs) => {
    console.log('Search query:', data.query);
    // Handle search logic
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex items-center">
      <TextField
        label="Search"
        name="query"
        inputRef={register}
        variant="outlined"
        margin="normal"
        className="flex-grow"
      />
      <Button type="submit" variant="contained" color="primary" className="ml-2">
        Search
      </Button>
    </form>
  );
};

export default SearchForm;