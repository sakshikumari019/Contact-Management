import React from 'react';

function SearchBar({ value, onChange }) {
  return (
    <section className="search-card">
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by name or phone number"
      />
    </section>
  );
}

export default SearchBar;
