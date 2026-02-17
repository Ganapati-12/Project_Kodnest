import { useMemo, useState, useEffect } from 'react'
import { JOBS } from '../data/jobs'
import { getStatusMap } from '../utils/status'
import FilterBar from '../components/FilterBar'
import JobCard from '../components/JobCard'
import { getPreferences } from '../utils/preferences'
import { computeMatchScore } from '../utils/matchScore'
import { getSalarySortValue } from '../utils/matchScore'

const defaultFilters = {
  keyword: '',
  location: '',
  mode: '',
  experience: '',
  source: '',
  status: '',
  sort: 'latest',
}

export default function DashboardPage() {
  const [filters, setFilters] = useState(defaultFilters)
  const [refreshKey, setRefreshKey] = useState(0)
  const [showOnlyMatches, setShowOnlyMatches] = useState(false)
  const [preferences, setPreferencesState] = useState(() => getPreferences())

  useEffect(() => {
    const refresh = () => setPreferencesState(getPreferences())
    window.addEventListener('focus', refresh)
    return () => window.removeEventListener('focus', refresh)
  }, [])

  const jobsWithScore = useMemo(() => {
    return JOBS.map((job) => ({
      job,
      matchScore: computeMatchScore(job, preferences),
    }))
  }, [preferences])

  const filteredAndSorted = useMemo(() => {
    let list = jobsWithScore.map(({ job, matchScore }) => ({ job, matchScore }))
    const kw = (filters.keyword || '').trim().toLowerCase()
    if (kw) {
      list = list.filter(
        ({ job }) =>
          job.title.toLowerCase().includes(kw) ||
          job.company.toLowerCase().includes(kw)
      )
    }
    if (filters.location) list = list.filter(({ job }) => job.location === filters.location)
    if (filters.mode) list = list.filter(({ job }) => job.mode === filters.mode)
    if (filters.experience) list = list.filter(({ job }) => job.experience === filters.experience)
    if (filters.source) list = list.filter(({ job }) => job.source === filters.source)

    if (filters.status) {
      const statusMap = getStatusMap()
      list = list.filter(({ job }) => (statusMap[job.id] || 'Not Applied') === filters.status)
    }

    if (showOnlyMatches && preferences && preferences.minMatchScore != null) {
      const threshold = preferences.minMatchScore
      list = list.filter(({ matchScore }) => matchScore != null && matchScore >= threshold)
    }

    const sort = filters.sort || 'latest'
    if (sort === 'oldest') {
      list.sort((a, b) => b.job.postedDaysAgo - a.job.postedDaysAgo)
    } else if (sort === 'match') {
      list.sort((a, b) => (b.matchScore ?? 0) - (a.matchScore ?? 0))
    } else if (sort === 'salary') {
      list.sort((a, b) => getSalarySortValue(b.job.salaryRange) - getSalarySortValue(a.job.salaryRange))
    } else {
      list.sort((a, b) => a.job.postedDaysAgo - b.job.postedDaysAgo)
    }
    return list
  }, [filters, showOnlyMatches, preferences, jobsWithScore, refreshKey])

  return (
    <div className="kn-page-content kn-page-content--full">
      <h1 className="kn-heading-1">Dashboard</h1>
      {!preferences && (
        <div className="kn-banner" role="status">
          Set your preferences to activate intelligent matching.
        </div>
      )}
      <FilterBar filters={filters} onFiltersChange={setFilters} />
      {preferences && (
        <label className="kn-toggle-label">
          <input
            type="checkbox"
            checked={showOnlyMatches}
            onChange={(e) => setShowOnlyMatches(e.target.checked)}
            className="kn-checkbox"
          />
          <span>Show only jobs above my threshold</span>
        </label>
      )}
      {filteredAndSorted.length === 0 ? (
        <div className="kn-empty-state">
          <p className="kn-empty-state__title">No roles match your criteria.</p>
          <p className="kn-empty-state__text">
            Adjust filters or lower threshold.
          </p>
        </div>
      ) : (
        <div className="kn-job-grid" key={refreshKey}>
          {filteredAndSorted.map(({ job, matchScore }) => (
            <JobCard
              key={job.id}
              job={job}
              matchScore={matchScore}
              onSavedChange={() => setRefreshKey((k) => k + 1)}
              onStatusChange={() => setRefreshKey((k) => k + 1)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
