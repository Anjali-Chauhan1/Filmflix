// Filter movies by selected genre
export function filterByGenre(movieArray, selectedGenre) {
  if (!selectedGenre || selectedGenre === 'All') return movieArray;
  return movieArray.filter(movie => movie.genre === selectedGenre);
}

export function sortByRating(movieArray, order = 'desc') {
  return [...movieArray].sort((a, b) => (order === 'desc' ? b.rating - a.rating : a.rating - b.rating));
}
