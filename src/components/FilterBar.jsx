import { useMemo } from 'react'
import { JOBS } from '../data/jobs'

const MODES = ['Remote', 'Hybrid', 'Onsite']
const EXPERIENCES = ['Fresher', '0-1', '1-3', '3-5']
const SOURCES = ['LinkedIn', 'Naukri', 'Indeed']
const STATUS_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'Not Applied', label: 'Not Applied' },
  { value: 'Applied', label: 'Applied' },
  { value: 'Rejected', label: 'Rejected' },
  { value: 'Selected', label: 'Selected' },
]

const SORT_OPTIONS = [
  { value: 'latest', label: 'Latest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'match', label: 'Match Score' },
  { value: 'salary', label: 'Salary' },
]

export default function FilterBar({ filters, onFiltersChange }) {
  const locations = useMemo(() => {
    const set = new Set(JOBS.map((j) => j.location).sort())
    return Array.from(set)
  }, [])

  const update = (key, value) => {
    onFiltersChange((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="kn-filter-bar">
      <input
        type="search"
        className="kn-input kn-filter-bar__search"
        placeholder="Search title or company..."
        value={filters.keyword}
        onChange={(e) => update('keyword', e.target.value)}
        aria-label="Search jobs"
      />
      <select
        className="kn-select kn-filter-bar__select"
        value={filters.location}
        onChange={(e) => update('location', e.target.value)}
        aria-label="Filter by location"
      >
        <option value="">All locations</option>
        {locations.map((loc) => (
          <option key={loc} value={loc}>{loc}</option>
        ))}
      </select>
      <select
        className="kn-select kn-filter-bar__select"
        value={filters.mode}
        onChange={(e) => update('mode', e.target.value)}
        aria-label="Filter by mode"
      >
        <option value="">All modes</option>
        {MODES.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>
      <select
        className="kn-select kn-filter-bar__select"
        value={filters.experience}
        onChange={(e) => update('experience', e.target.value)}
        aria-label="Filter by experience"
      >
        <option value="">All experience</option>
        {EXPERIENCES.map((e) => (
          <option key={e} value={e}>{e}</option>
        ))}
      </select>
      <select
        className="kn-select kn-filter-bar__select"
        value={filters.status ?? ''}
        onChange={(e) => update('status', e.target.value)}
        aria-label="Filter by status"
      >
        {STATUS_OPTIONS.map((o) => (
          <option key={o.value || 'all'} value={o.value}>{o.label}</option>
        ))}
      </select>
      <select
        className="kn-select kn-filter-bar__select"
        value={filters.source}
        onChange={(e) => update('source', e.target.value)}
        aria-label="Filter by source"
      >
        <option value="">All sources</option>
        {SOURCES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <select
        className="kn-select kn-filter-bar__select"
        value={filters.sort}
        onChange={(e) => update('sort', e.target.value)}
        aria-label="Sort order"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  )
}
