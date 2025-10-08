import React from 'react'

// Filter: controls for filtering movies by title and minimum rating
// Props:
// - title (string) current title filter
// - minRating (number) current minimum rating filter
// - onTitleChange(string)
// - onRatingChange(number)
export default function Filter({ title, minRating, onTitleChange, onRatingChange }) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Search by title..."
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
      />

      <label>
        Min Rating:
        <select value={minRating} onChange={(e) => onRatingChange(Number(e.target.value))}>
          <option value={0}>All</option>
          <option value={1}>1+</option>
          <option value={2}>2+</option>
          <option value={3}>3+</option>
          <option value={4}>4+</option>
          <option value={5}>5</option>
        </select>
      </label>
    </div>
  )
}
