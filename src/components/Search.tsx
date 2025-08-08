import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';

interface SearchProps {
  onSearch: (term: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [term, setTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(term);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center">
      <input
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        className="border p-2 flex-1"
        placeholder="Search..."
        aria-label="Search"
      />
      <button type="submit" className="p-2 bg-blue-500 text-white">
        <FaSearch />
      </button>
    </form>
  );
};

export default Search;