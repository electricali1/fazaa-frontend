import './StarRating.css'

function StarRating({ value, onChange }) {
  const rounded = Math.round(value)
  const stars = [1, 2, 3, 4, 5]

  if (!onChange) {
    return (
      <span className="stars">
        {stars.map((star) => (star <= rounded ? '★' : '☆')).join('')}
      </span>
    )
  }

  return (
    <span className="stars stars-input">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          aria-label={`${star} stars`}
          onClick={() => onChange(star)}
        >
          {star <= rounded ? '★' : '☆'}
        </button>
      ))}
    </span>
  )
}

export default StarRating
