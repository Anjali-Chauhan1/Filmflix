import React, { useContext } from 'react';
import { WatchlistContext } from '../context/WatchlistContext';

export default function MovieCard({ movie, onOpen }) {
  const { watchlist, addMovie, removeMovie } = useContext(WatchlistContext);
  const inList = watchlist.find(m => m.id === movie.id);

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-4 flex flex-col h-full">
      <img
        src={movie.poster}
        alt={movie.title}
        className="rounded-md w-full h-72 object-cover mb-3"
      />
      <h3 className="font-semibold text-base text-white mb-1">{movie.title}</h3>
      <p className="text-xs text-gray-400 mb-2">{movie.genre} • {movie.year}</p>
      <div className="mt-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="text-yellow-500 font-semibold text-sm">⭐ {movie.rating}</div>
        </div>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => onOpen(movie)}
            className="w-full px-3 py-2 text-sm border border-gray-600 rounded hover:bg-gray-700 text-gray-100 transition-colors"
          >
            View Details
          </button>
          {inList ? (
            <button
              onClick={() => removeMovie(movie.id)}
              className="w-full px-3 py-2 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
            >
              Remove
            </button>
          ) : (
            <button
              onClick={() => addMovie(movie)}
              className="w-full px-3 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
             + Add to Watchlist
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
