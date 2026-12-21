import { useState } from 'react'
import './ApplicationForm.css'

function ApplicationForm({ initialMessage = '', initialPrice = '', submitLabel, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    message: initialMessage,
    proposedPrice: initialPrice,
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    const data = { message: formData.message }
    if (formData.proposedPrice !== '') {
      data.proposedPrice = Number(formData.proposedPrice)
    }

    try {
      await onSubmit(data)
    } catch (err) {
      setError(err.response?.data?.err || 'Something went wrong.')
      setSubmitting(false)
    }
  }

  return (
    <form className="application-form" onSubmit={handleSubmit}>
      {error && <p className="error">{error}</p>}

      <label htmlFor="message">Message to the owner</label>
      <textarea
        id="message"
        name="message"
        rows="4"
        value={formData.message}
        onChange={handleChange}
        placeholder="Say why you are a good fit for this task"
        required
      />

      <label htmlFor="proposedPrice">Your price in BD (optional)</label>
      <input
        id="proposedPrice"
        name="proposedPrice"
        type="number"
        min="0"
        step="0.5"
        value={formData.proposedPrice}
        onChange={handleChange}
      />

      <div className="application-form-buttons">
        <button type="submit" disabled={submitting}>
          {submitting ? 'Sending...' : submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="application-form-cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default ApplicationForm
