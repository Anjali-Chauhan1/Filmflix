import React, { useState, useMemo } from 'react';
import moviesData, { trending } from '../data/movies';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import GenreFilter from '../components/GenreFilter';
import PageNavigator from '../components/PageNavigator';
import { filterByGenre, sortByRating } from '../utils/filters';

export default function Home() {
  const [genreSelected, setGenreSelected] = useState('All');
  const [ratingOrder, setRatingOrder] = useState('desc');
  const [pageNumber, setPageNumber] = useState(1);
  const [modalMovie, setModalMovie] = useState(null);

  const itemsPerPage = 5;

  const allMovies = [...trending, ...moviesData];

  const trendingPages = Math.ceil(trending.length / itemsPerPage);
  const currentSection = pageNumber <= trendingPages ? 'trending' : 'hits';
  
  const currentDataSource = currentSection === 'trending' ? trending : moviesData;

  const genreList = useMemo(() => {
    return Array.from(new Set(currentDataSource.map(movie => movie.genre)));
  }, [currentSection]);

  const moviesProcessed = useMemo(() => {
    let filtered = filterByGenre(currentDataSource, genreSelected);
    return sortByRating(filtered, ratingOrder);
  }, [genreSelected, ratingOrder, currentSection]);

  const sectionPages = Math.ceil(moviesProcessed.length / itemsPerPage);
  const sectionPage = currentSection === 'trending' ? pageNumber : pageNumber - trendingPages;
  
  const startIdx = (sectionPage - 1) * itemsPerPage;
  const currentMovies = moviesProcessed.slice(startIdx, startIdx + itemsPerPage);

  const trendingTotalPages = Math.ceil(trending.length / itemsPerPage);
  const hitsTotalPages = Math.ceil(moviesData.length / itemsPerPage);
  const totalPages = trendingTotalPages + hitsTotalPages;

  if (pageNumber > totalPages) setPageNumber(totalPages);

  return (
    <>
      {/* Hero Banner Section */}
      <div className="relative w-full h-screen mb-8 bg-gray-900">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-gray-900"
          style={{
            backgroundImage: 'url(https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/0393E9AD080D5EB915DC9AE3D3796B90D0AF65C5839E937E195DA876D95844DA/compose?format=webp&width=2560)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-gray-900"></div>
        </div>
        
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg">
            Welcome to Filmflix
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl drop-shadow-md">
            Discover and explore thousands of movies. Your ultimate movie collection starts here.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            className="px-8 py-4 bg-red-600 text-white text-lg font-semibold rounded-lg hover:bg-red-700 transition-colors shadow-lg"
          >
            Browse Movies
          </button>
          
          <div className="absolute bottom-10 animate-bounce">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Movies Section */}
      <div className="max-w-6xl mx-auto p-4">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
          <h2 className="text-4xl font-bold text-white">
            {currentSection === 'trending' ? 'Trending Now' : "2000's Hits"}
          </h2>
          <div className="flex gap-3 items-center">
            <GenreFilter genres={genreList} value={genreSelected} onChange={setGenreSelected} />
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-200">Sort by:</label>
              <select
                value={ratingOrder}
                onChange={e => setRatingOrder(e.target.value)}
                className="border border-gray-600 px-2 py-1 rounded hover:border-gray-500 bg-gray-800 text-gray-100"
              >
                <option value="desc">High → Low</option>
                <option value="asc">Low → High</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-6">
          {currentMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onOpen={setModalMovie} />
          ))}
        </div>

        <PageNavigator currentPage={pageNumber} totalPages={totalPages} onPageChange={setPageNumber} />

        {modalMovie && <MovieModal movie={modalMovie} onClose={() => setModalMovie(null)} />}
      </div>
    </>
  );
}