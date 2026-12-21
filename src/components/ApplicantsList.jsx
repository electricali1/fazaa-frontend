import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import * as applicationService from '../services/applicationService'
import { whatsappLink } from '../utils/format'
import ReviewForm from './ReviewForm'
import './ApplicantsList.css'

function ApplicantsList({ taskId, workersNeeded, taskStatus, onAccepted }) {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadApplications() {
      try {
        const data = await applicationService.forTask(taskId)
        setApplications(data)
      } catch (err) {
        setError(err.response?.data?.err || 'Could not load the applicants.')
      } finally {
        setLoading(false)
      }
    }

    loadApplications()
  }, [taskId])

  function changeStatus(applicationId, status) {
    setApplications(
      applications.map((a) => (a._id === applicationId ? { ...a, status } : a))
    )
  }

  async function handleAccept(applicationId) {
    setError('')
    try {
      await applicationService.accept(applicationId)
      changeStatus(applicationId, 'accepted')
      onAccepted()
    } catch (err) {
      setError(err.response?.data?.err || 'Could not accept the applicant.')
    }
  }

  async function handleReject(applicationId) {
    setError('')
    try {
      await applicationService.reject(applicationId)
      changeStatus(applicationId, 'rejected')
    } catch (err) {
      setError(err.response?.data?.err || 'Could not reject the applicant.')
    }
  }

  const acceptedCount = applications.filter((a) => a.status === 'accepted').length

  return (
    <section className="applicants">
      <h2>Applicants</h2>
      <p className="muted">
        {acceptedCount} / {workersNeeded} helpers accepted
      </p>

      {error && <p className="error">{error}</p>}
      {loading && <p className="muted">Loading...</p>}
      {!loading && applications.length === 0 && (
        <p className="muted">No one has applied yet.</p>
      )}

      <ul className="applicants-list">
        {applications.map((application) => (
          <li key={application._id} className="applicant">
            <div className="applicant-top">
              <Link to={`/profile/${application.helper._id}`}>
                {application.helper.username}
              </Link>
              <span className={`application-status application-status-${application.status}`}>
                {application.status}
              </span>
            </div>

            <p className="muted">
              Rating: {application.helper.ratingAvg} ({application.helper.ratingCount} reviews)
              {application.helper.area && ` · ${application.helper.area}`}
            </p>
            {application.helper.skills?.length > 0 && (
              <p className="muted">Skills: {application.helper.skills.join(', ')}</p>
            )}
            {application.message && <p>{application.message}</p>}
            {application.proposedPrice !== undefined && (
              <p>Asks for: {application.proposedPrice} BD</p>
            )}

            {application.status === 'pending' && (
              <div className="applicant-buttons">
                {taskStatus === 'open' && (
                  <button type="button" onClick={() => handleAccept(application._id)}>
                    Accept
                  </button>
                )}
                <button
                  type="button"
                  className="applicant-reject"
                  onClick={() => handleReject(application._id)}
                >
                  Reject
                </button>
              </div>
            )}

            {application.status === 'accepted' && application.helper.whatsappNumber && (
              <a
                className="applicant-whatsapp"
                href={whatsappLink(application.helper.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
              >
                Message on WhatsApp
              </a>
            )}

            {application.status === 'accepted' && taskStatus === 'done' && (
              <ReviewForm
                taskId={taskId}
                reviewee={application.helper._id}
                revieweeName={application.helper.username}
              />
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ApplicantsList
