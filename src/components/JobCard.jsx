import { useState } from 'react'
import { getSavedIds, saveJobId, unsaveJobId } from '../utils/savedJobs'
import { getStatus, setStatus, STATUS_VALUES } from '../utils/status'
import { showToast } from './Toast'
import JobModal from './JobModal'

function formatPosted(days) {
  if (days === 0) return 'Today'
  if (days === 1) return '1 day ago'
  return `${days} days ago`
}

function getScoreBadgeClass(score) {
  if (score == null) return 'kn-score-badge--none'
  if (score >= 80) return 'kn-score-badge--high'
  if (score >= 60) return 'kn-score-badge--medium'
  if (score >= 40) return 'kn-score-badge--neutral'
  return 'kn-score-badge--low'
}

export default function JobCard({ job, matchScore = null, onSavedChange, onStatusChange }) {
  const [modalOpen, setModalOpen] = useState(false)
  const savedIds = getSavedIds()
  const isSaved = savedIds.includes(job.id)
  const currentStatus = getStatus(job.id)

  const handleStatusClick = (status) => {
    setStatus(job.id, status)
    if (status !== 'Not Applied') {
      showToast(`Status updated: ${status}`)
    }
    onStatusChange?.()
  }

  const handleSave = () => {
    if (isSaved) {
      unsaveJobId(job.id)
    } else {
      saveJobId(job.id)
    }
    onSavedChange?.()
  }

  const handleApply = () => {
    window.open(job.applyUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <article className="kn-job-card">
        <div className="kn-job-card__top">
          <h3 className="kn-job-card__title">{job.title}</h3>
          <div className="kn-job-card__badges">
            {matchScore != null && (
              <span className={`kn-score-badge ${getScoreBadgeClass(matchScore)}`} title="Match score">
                {matchScore}
              </span>
            )}
            <span className="kn-job-card__source kn-badge">{job.source}</span>
          </div>
        </div>
        <p className="kn-job-card__company">{job.company}</p>
        <p className="kn-job-card__meta">
          {job.location} · {job.mode} · {job.experience}
        </p>
        <p className="kn-job-card__salary">{job.salaryRange}</p>
        <p className="kn-job-card__posted">{formatPosted(job.postedDaysAgo)}</p>
        <div className="kn-job-card__status-group" role="group" aria-label="Job status">
          {STATUS_VALUES.map((status) => (
            <button
              key={status}
              type="button"
              className={`kn-status-btn kn-status-btn--${status.toLowerCase().replace(/\s+/g, '-')} ${currentStatus === status ? 'kn-status-btn--active' : ''}`}
              onClick={() => handleStatusClick(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <div className="kn-job-card__actions">
          <button type="button" className="kn-btn kn-btn-secondary kn-btn--sm" onClick={() => setModalOpen(true)}>
            View
          </button>
          <button
            type="button"
            className={`kn-btn kn-btn-secondary kn-btn--sm ${isSaved ? 'kn-btn--saved' : ''}`}
            onClick={handleSave}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
          <button type="button" className="kn-btn kn-btn-primary kn-btn--sm" onClick={handleApply}>
            Apply
          </button>
        </div>
      </article>
      {modalOpen && (
        <JobModal job={job} onClose={() => setModalOpen(false)} />
      )}
    </>
  )
}
