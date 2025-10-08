import { useState, useMemo } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import MovieList from './components/MovieList'
import Filter from './components/Filter'
import AddMovieForm from './components/AddMovieForm'

// Example starter movies
const STARTER_MOVIES = [
  {
    title: 'The Matrix',
    description: 'A hacker discovers reality is a simulation.',
    posterURL: 'https://via.placeholder.com/200x300?text=Matrix',
    rating: 5,
  },
  {
    title: 'Inception',
    description: 'Dreams within dreams.',
    posterURL: 'https://via.placeholder.com/200x300?text=Inception',
    rating: 4,
  },
]

function App() {
  // movies: array of movie objects; setMovies updates the list (add/remove/edit)
  const [movies, setMovies] = useState(STARTER_MOVIES)

  // Filters: title substring and minimum rating
  const [titleFilter, setTitleFilter] = useState('')
  const [minRating, setMinRating] = useState(0)

  // Derived filtered list using useMemo for performance
  const filtered = useMemo(() => {
    const t = titleFilter.trim().toLowerCase()
    return movies.filter((m) => {
      const matchesTitle = !t || m.title.toLowerCase().includes(t)
      const matchesRating = m.rating >= minRating
      return matchesTitle && matchesRating
    })
  }, [movies, titleFilter, minRating])

  // Add a new movie — uses functional update to avoid stale closures
  function handleAdd(movie) {
    setMovies((prev) => [movie, ...prev])
  }

  return (
    <div>
      <div className="branding">
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Movie App (React Hooks)</h1>

      <div className="controls">
        <Filter
          title={titleFilter}
          minRating={minRating}
          onTitleChange={setTitleFilter}
          onRatingChange={setMinRating}
        />

        <AddMovieForm onAdd={handleAdd} />
      </div>

      <MovieList movies={filtered} />

      <p className="read-the-docs">Movies shown: {filtered.length} (total: {movies.length})</p>
    </div>
  )
}

export default App
