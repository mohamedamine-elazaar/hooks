import React, { useState } from 'react'

// AddMovieForm: simple controlled form to add a new movie
// Props: onAdd(movie)
export default function AddMovieForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [posterURL, setPosterURL] = useState('')
  const [rating, setRating] = useState(3)

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    const newMovie = { title: title.trim(), description, posterURL, rating: Number(rating) }
    onAdd(newMovie)
    setTitle('')
    setDescription('')
    setPosterURL('')
    setRating(3)
  }

  return (
    <form className="add-movie" onSubmit={handleSubmit}>
      <h3>Add a movie</h3>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      <input value={posterURL} onChange={(e) => setPosterURL(e.target.value)} placeholder="Poster URL" />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description" />
      <label>
        Rating:
        <input type="number" min={0} max={5} value={rating} onChange={(e) => setRating(e.target.value)} />
      </label>
      <button type="submit">Add Movie</button>
    </form>
  )
}
