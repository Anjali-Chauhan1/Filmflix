import React from 'react';

export default function GenreFilter({ genres, value, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <label className="text-sm font-medium text-gray-200">Genre:</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="border border-gray-600 px-2 py-1 rounded hover:border-gray-500 bg-gray-800 text-gray-100"
      >
        <option value="All">All</option>
        {genres.map(g => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>
    </div>
  );
}
