'use client';
import React from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Tìm kiếm theo tiêu đề..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border p-2 w-full"
    />
  );
};

export default SearchBar;
