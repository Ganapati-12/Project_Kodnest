import { useState, useMemo, useEffect } from 'react'
import { JOBS } from '../data/jobs'
import { getPreferences } from '../utils/preferences'
import { getRecentStatusUpdates } from '../utils/status'
import {
  getDigestForDate,
  getOrCreateDigestForToday,
  getTodayFormattedDate,
} from '../utils/digest'

function formatStatusDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

const jobById = (id) => JOBS.find((j) => j.id === id)

function formatDigestPlainText(items, dateLabel) {
  const lines = [
    'Top 10 Jobs For You — 9AM Digest',
    dateLabel,
    '',
  ]
  items.forEach(({ job, matchScore }, i) => {
    lines.push(`${i + 1}. ${job.title} | ${job.company} | ${job.location} | ${job.experience} | Match: ${matchScore}`)
    lines.push(`   Apply: ${job.applyUrl}`)
    lines.push('')
  })
  lines.push('This digest was generated based on your preferences.')
  return lines.join('\n')
}

export default function DigestPage() {
  const [digest, setDigest] = useState(() => getDigestForDate(new Date()))
  const [copied, setCopied] = useState(false)
  const [statusRefresh, setStatusRefresh] = useState(0)

  const preferences = useMemo(() => getPreferences(), [])
  const recentUpdates = useMemo(() => getRecentStatusUpdates(10), [statusRefresh])
  const todayLabel = useMemo(() => getTodayFormattedDate(), [])

  const hasDigest = digest && digest.length > 0
  const noPreferences = !preferences
  const noMatches = !noPreferences && digest && digest.length === 0

  useEffect(() => {
    const handler = () => setStatusRefresh((k) => k + 1)
    window.addEventListener('focus', handler)
    return () => window.removeEventListener('focus', handler)
  }, [])

  const handleGenerate = () => {
    const items = getOrCreateDigestForToday()
    setDigest(items)
  }

  const handleCopy = () => {
    if (!hasDigest) return
    const text = formatDigestPlainText(digest, todayLabel)
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const handleEmailDraft = () => {
    if (!hasDigest) return
    const body = formatDigestPlainText(digest, todayLabel)
    const subject = encodeURIComponent('My 9AM Job Digest')
    const bodyEnc = encodeURIComponent(body)
    window.location.href = `mailto:?subject=${subject}&body=${bodyEnc}`
  }

  if (noPreferences) {
    return (
      <div className="kn-page-content">
        <h1 className="kn-heading-1">Digest</h1>
        <div className="kn-digest-block" role="alert">
          <p className="kn-digest-block__title">Set preferences to generate a personalized digest.</p>
          <p className="kn-digest-block__text">
            Go to Settings to add your role keywords, locations, and other preferences.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="kn-page-content">
      <h1 className="kn-heading-1">Digest</h1>
      <p className="kn-subtext">
        Your daily top 10 jobs, matched to your preferences.
      </p>

      <div className="kn-digest-actions">
        <button
          type="button"
          className="kn-btn kn-btn-primary"
          onClick={handleGenerate}
        >
          Generate Today&apos;s 9AM Digest (Simulated)
        </button>
      </div>

      <p className="kn-digest-note">
        Demo Mode: Daily 9AM trigger simulated manually.
      </p>

      {noMatches && (
        <div className="kn-digest-block">
          <p className="kn-digest-block__title">No matching roles today.</p>
          <p className="kn-digest-block__text">Check again tomorrow.</p>
        </div>
      )}

      {hasDigest && (
        <>
          <div className="kn-digest-card">
            <header className="kn-digest-card__header">
              <h2 className="kn-digest-card__headline">Top 10 Jobs For You — 9AM Digest</h2>
              <p className="kn-digest-card__date">{todayLabel}</p>
            </header>
            <ul className="kn-digest-card__list">
              {digest.map(({ job, matchScore }) => (
                <li key={job.id} className="kn-digest-item">
                  <div className="kn-digest-item__main">
                    <span className="kn-digest-item__title">{job.title}</span>
                    <span className="kn-digest-item__company">{job.company}</span>
                    <span className="kn-digest-item__meta">
                      {job.location} · {job.experience} · Match: {matchScore}
                    </span>
                  </div>
                  <a
                    href={job.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kn-btn kn-btn-primary kn-btn--sm"
                  >
                    Apply
                  </a>
                </li>
              ))}
            </ul>
            <footer className="kn-digest-card__footer">
              This digest was generated based on your preferences.
            </footer>
          </div>
          <div className="kn-digest-actions kn-digest-actions--secondary">
            <button
              type="button"
              className="kn-btn kn-btn-secondary"
              onClick={handleCopy}
            >
              {copied ? 'Copied' : 'Copy Digest to Clipboard'}
            </button>
            <button
              type="button"
              className="kn-btn kn-btn-secondary"
              onClick={handleEmailDraft}
            >
              Create Email Draft
            </button>
          </div>
        </>
      )}

      {!hasDigest && !noMatches && (
        <div className="kn-empty-state">
          <p className="kn-empty-state__title">No digest yet</p>
          <p className="kn-empty-state__text">
            Click &quot;Generate Today&apos;s 9AM Digest&quot; to create your personalized list.
          </p>
        </div>
      )}

      <section className="kn-digest-section" aria-labelledby="recent-status-heading">
        <h2 id="recent-status-heading" className="kn-heading-2">Recent Status Updates</h2>
        {recentUpdates.length === 0 ? (
          <p className="kn-digest-section__empty">No status updates yet.</p>
        ) : (
          <ul className="kn-status-updates-list">
            {recentUpdates.map(({ jobId, status, changedAt }, i) => {
              const job = jobById(jobId)
              if (!job) return null
              return (
                <li key={`${jobId}-${changedAt}-${i}`} className="kn-status-update-item">
                  <span className="kn-status-update-item__title">{job.title}</span>
                  <span className="kn-status-update-item__company">{job.company}</span>
                  <span className={`kn-status-update-item__status kn-status-badge--${status.toLowerCase().replace(/\s+/g, '-')}`}>{status}</span>
                  <span className="kn-status-update-item__date">{formatStatusDate(changedAt)}</span>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
