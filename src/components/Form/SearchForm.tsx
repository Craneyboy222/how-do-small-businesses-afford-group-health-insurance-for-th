import React from 'react';
import { useForm } from 'react-hook-form';
import { TextInput, Button } from '../UI';

interface SearchFormData {
  query: string;
}

const SearchForm: React.FC = () => {
  const { register, handleSubmit } = useForm<SearchFormData>();

  const onSubmit = (data: SearchFormData) => {
    // Implement search logic
    console.log('Searching for', data.query);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-2">
      <TextInput
        label="Search"
        {...register('query')}
        aria-label="Search"
      />
      <Button type="submit">
        Search
      </Button>
    </form>
  );
};

export default SearchForm;