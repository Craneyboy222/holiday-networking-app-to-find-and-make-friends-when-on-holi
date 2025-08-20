import React, { useState } from 'react';
import { Input, InputLabel, FormControl } from '@mui/material';

interface SearchProps {
  onSearch: (query: string) => void;
}

export const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Search Form">
      <FormControl fullWidth>
        <InputLabel htmlFor="search-input">Search</InputLabel>
        <Input
          id="search-input"
          value={query}
          onChange={handleChange}
          aria-label="Search Input"
        />
      </FormControl>
    </form>
  );
};