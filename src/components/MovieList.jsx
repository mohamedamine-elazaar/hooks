import React from 'react'
import MovieCard from './MovieCard'

// MovieList: renders an array of movies using MovieCard
// Props: { movies: Array<movie> }
export default function MovieList({ movies }) {
  if (!movies || movies.length === 0) return <p>No movies to show.</p>

  return (
    <div className="movie-list">
      {movies.map((m, idx) => (
        <MovieCard key={`${m.title}-${idx}`} movie={m} />
      ))}
    </div>
  )
}
