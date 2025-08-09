"use client";

import { useState } from 'react';

export default function SearchBar({ onSearch }: { onSearch: (q: string) => void }) {
  const [value, setValue] = useState('');
  return (
    <form
      role="search"
      className="w-full flex items-center gap-2"
      onSubmit={(e) => { e.preventDefault(); onSearch(value.trim()); }}
      aria-label="Search planets"
    >
      <label htmlFor="search" className="sr-only">Search planets</label>
      <input
        id="search"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search by planet or host star"
        className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <button type="submit" className="rounded-md bg-indigo-600 px-4 py-2 text-white text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">Search</button>
    </form>
  );
}