import React from 'react'

// MovieCard: displays a single movie's title, description, poster and rating
// Props: { movie: { title, description, posterURL, rating } }
export default function MovieCard({ movie }) {
  const { title, description, posterURL, rating } = movie

  return (
    <div className="movie-card">
      <img className="poster" src={posterURL} alt={`${title} poster`} />
      <div className="movie-body">
        <h3 className="movie-title">{title}</h3>
        <p className="movie-desc">{description}</p>
        <div className="movie-rating">Rating: {rating} / 5</div>
      </div>
    </div>
  )
}
