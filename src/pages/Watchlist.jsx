import React, { useContext, useState } from 'react';
import { WatchlistContext } from '../context/WatchlistContext';
import MovieModal from '../components/MovieModal';

export default function Watchlist() {
  const { watchlist, removeMovie } = useContext(WatchlistContext);
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-white">My Watchlist</h1>

      {watchlist.length === 0 ? (
        <p className="mt-4 text-gray-400">Your watchlist is empty. Add movies from Home!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
          {watchlist.map(movie => (
            <div key={movie.id} className="bg-gray-800 rounded-lg shadow-lg p-3 flex flex-col">
              <img
                src={movie.poster}
                alt={movie.title}
                className="rounded-md w-full h-64 object-cover mb-3"
              />
              <h3 className="font-semibold text-lg text-white">{movie.title}</h3>
              <p className="text-sm text-gray-400">{movie.genre} • {movie.year}</p>
              <div className="mt-2 flex items-center justify-between">
                <div className="text-yellow-500 font-semibold">⭐ {movie.rating}</div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedMovie(movie)}
                    className="px-3 py-1 border border-gray-600 rounded hover:bg-gray-700 text-gray-100"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => removeMovie(movie.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedMovie && <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />}
    </div>
  );
}
