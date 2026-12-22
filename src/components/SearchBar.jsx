import React from 'react';

export default function SearchBar({ value, onChange }) {
  return (
    <label className="search-field">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search for something lovely..."
        aria-label="Search products by name"
      />
      <span className="search-shortcut">⌘ K</span>
    </label>
  );
}
