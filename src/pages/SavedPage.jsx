import { useMemo, useState } from 'react'
import { JOBS } from '../data/jobs'
import { getSavedIds } from '../utils/savedJobs'
import { getPreferences } from '../utils/preferences'
import { computeMatchScore } from '../utils/matchScore'
import JobCard from '../components/JobCard'

export default function SavedPage() {
  const [refreshKey, setRefreshKey] = useState(0)
  const savedIds = useMemo(() => getSavedIds(), [refreshKey])
  const preferences = useMemo(() => getPreferences(), [])
  const savedJobs = useMemo(
    () => JOBS.filter((j) => savedIds.includes(j.id)),
    [savedIds]
  )
  const savedWithScore = useMemo(
    () => savedJobs.map((job) => ({ job, matchScore: computeMatchScore(job, preferences) })),
    [savedJobs, preferences]
  )

  if (savedIds.length === 0) {
    return (
      <div className="kn-page-content">
        <h1 className="kn-heading-1">Saved</h1>
        <div className="kn-empty-state">
          <p className="kn-empty-state__title">No saved jobs</p>
          <p className="kn-empty-state__text">
            Save jobs from the Dashboard to see them here.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="kn-page-content kn-page-content--full">
      <h1 className="kn-heading-1">Saved</h1>
      <p className="kn-subtext">{savedJobs.length} job{savedJobs.length !== 1 ? 's' : ''} saved</p>
      <div className="kn-job-grid" key={refreshKey}>
        {savedWithScore.map(({ job, matchScore }) => (
          <JobCard key={job.id} job={job} matchScore={matchScore} onSavedChange={() => setRefreshKey((k) => k + 1)} onStatusChange={() => setRefreshKey((k) => k + 1)} />
        ))}
      </div>
    </div>
  )
}
