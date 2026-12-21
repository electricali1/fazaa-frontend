import { useState } from 'react'
import * as reviewService from '../services/reviewService'
import StarRating from './StarRating'
import './ReviewForm.css'

function ReviewForm({ taskId, reviewee, revieweeName }) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (rating === 0) {
      setError('Please choose a rating.')
      return
    }

    setError('')
    setSubmitting(true)
    try {
      await reviewService.create(taskId, { reviewee, rating, comment })
      setSent(true)
    } catch (err) {
      setError(err.response?.data?.err || 'Could not send the review.')
    } finally {
      setSubmitting(false)
    }
  }

  if (sent) {
    return <p className="review-form-sent">Thanks! Your review for {revieweeName} was sent.</p>
  }

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <p className="review-form-title">Review {revieweeName}</p>
      {error && <p className="error">{error}</p>}

      <StarRating value={rating} onChange={setRating} />

      <textarea
        name="comment"
        rows="3"
        placeholder="How did it go? (optional)"
        value={comment}
        onChange={(event) => setComment(event.target.value)}
      />

      <button type="submit" disabled={submitting}>
        {submitting ? 'Sending...' : 'Send review'}
      </button>
    </form>
  )
}

export default ReviewForm
