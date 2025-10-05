import React from 'react';

export default function MovieModal({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-2xl shadow-xl max-w-3xl w-full p-6">
        <div className="flex justify-between items-start">
          <h2 className="text-2xl font-bold text-white">
            {movie.title} <span className="text-sm text-gray-400">({movie.year})</span>
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-200 text-xl">✕</button>
        </div>

        <div className="mt-4 flex flex-col md:flex-row gap-4">
          <img
            src={movie.poster}
            alt={movie.title}
            className="rounded-md w-full md:w-1/3 object-cover"
          />
          <div className="md:w-2/3">
            <p className="text-gray-300">{movie.description}</p>
            <p className="mt-3 text-sm text-gray-400">Genre: {movie.genre}</p>
            <p className="text-sm text-gray-400">Rating: ⭐ {movie.rating}</p>
            <p className="mt-3 text-sm text-gray-400">Cast: {movie.cast.join(', ')}</p>
          </div>
        </div>

        <div className="mt-4 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-700 text-gray-100 rounded hover:bg-gray-600"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
