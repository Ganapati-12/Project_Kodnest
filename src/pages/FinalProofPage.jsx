import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  getProofSubmission,
  setProofSubmissionField,
  isValidUrl,
  getSubmissionText,
} from '../utils/proofSubmission'
import { getProjectStatus, getStepCompletionSummary } from '../utils/projectStatus'

const FIELDS = [
  { key: 'lovableProjectLink', label: 'Lovable Project Link', placeholder: 'https://...' },
  { key: 'githubRepositoryLink', label: 'GitHub Repository Link', placeholder: 'https://github.com/...' },
  { key: 'deployedUrl', label: 'Deployed URL (Vercel or equivalent)', placeholder: 'https://...' },
]

export default function FinalProofPage() {
  const [data, setData] = useState(getProofSubmission)
  const [touched, setTouched] = useState({})
  const [copied, setCopied] = useState(false)

  const steps = useMemo(() => getStepCompletionSummary(), [data])
  const status = useMemo(() => getProjectStatus(), [data])

  const handleChange = (key, value) => {
    setProofSubmissionField(key, value)
    setData(getProofSubmission())
    setTouched((t) => ({ ...t, [key]: true }))
  }

  const handleBlur = (key) => {
    setTouched((t) => ({ ...t, [key]: true }))
  }

  const handleCopySubmission = () => {
    const text = getSubmissionText()
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const isShipped = status === 'Shipped'

  return (
    <div className="kn-page-content">
      <h1 className="kn-heading-1">Proof & Submission</h1>
      <p className="kn-subtext">
        Project 1 — Job Notification Tracker. Complete steps and artifacts to ship.
      </p>

      <div className="kn-proof-status-bar">
        <span className="kn-proof-status-bar__label">Status:</span>
        <span className={`kn-proof-badge kn-proof-badge--${status.toLowerCase().replace(/\s+/g, '-')}`}>
          {status}
        </span>
      </div>

      {isShipped && (
        <p className="kn-proof-shipped-msg">Project 1 Shipped Successfully.</p>
      )}

      <section className="kn-proof-section" aria-labelledby="step-summary-heading">
        <h2 id="step-summary-heading" className="kn-heading-2">Step Completion Summary</h2>
        <ul className="kn-proof-step-list">
          {steps.map(({ id, label, completed }) => (
            <li key={id} className="kn-proof-step-item">
              <span className="kn-proof-step-item__check" aria-hidden>
                {completed ? '✓' : '□'}
              </span>
              <span className={`kn-proof-step-item__label ${completed ? 'kn-proof-step-item__label--done' : ''}`}>
                {label}
              </span>
              <span className="kn-proof-step-item__status">
                {completed ? 'Completed' : 'Pending'}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="kn-proof-section" aria-labelledby="artifacts-heading">
        <h2 id="artifacts-heading" className="kn-heading-2">Artifact Collection</h2>
        {FIELDS.map(({ key, label, placeholder }) => {
          const value = data[key] || ''
          const showError = touched[key] && value && !isValidUrl(value)
          return (
            <div key={key} className="kn-field">
              <label className="kn-field__label" htmlFor={key}>
                {label}
              </label>
              <input
                id={key}
                type="url"
                className={`kn-input ${showError ? 'kn-input--error' : ''}`}
                placeholder={placeholder}
                value={value}
                onChange={(e) => handleChange(key, e.target.value)}
                onBlur={() => handleBlur(key)}
                aria-invalid={showError}
                aria-describedby={showError ? `${key}-error` : undefined}
              />
              {showError && (
                <span id={`${key}-error`} className="kn-field__error" role="alert">
                  Enter a valid URL (e.g. https://...)
                </span>
              )}
            </div>
          )
        })}
      </section>

      <div className="kn-proof-actions">
        <button
          type="button"
          className="kn-btn kn-btn-primary"
          onClick={handleCopySubmission}
        >
          {copied ? 'Copied' : 'Copy Final Submission'}
        </button>
      </div>

      <p className="kn-proof-hint">
        Ship is only marked when all 3 links are valid and all 10 test checklist items are passed.
      </p>

      <p className="kn-proof-links">
        <Link to="/jt/07-test" className="kn-link">Test checklist</Link>
        {' · '}
        <Link to="/jt/08-ship" className="kn-link">Ship</Link>
      </p>
    </div>
  )
}
