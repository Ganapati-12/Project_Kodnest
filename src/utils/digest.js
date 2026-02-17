import { JOBS } from '../data/jobs'
import { getPreferences } from './preferences'
import { computeMatchScore } from './matchScore'

export function getDigestKey(date) {
  const d = typeof date === 'string' ? date : formatDate(date)
  return `jobTrackerDigest_${d}`
}

function formatDate(d) {
  const x = d instanceof Date ? d : new Date()
  const y = x.getFullYear()
  const m = String(x.getMonth() + 1).padStart(2, '0')
  const day = String(x.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function getTodayKey() {
  return getDigestKey(new Date())
}

export function getDigestForDate(date) {
  try {
    const key = getDigestKey(date)
    const raw = localStorage.getItem(key)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function setDigestForDate(date, items) {
  const key = getDigestKey(date)
  localStorage.setItem(key, JSON.stringify(items))
}

/**
 * Top 10 jobs: sort by matchScore descending, then postedDaysAgo ascending.
 * Returns array of { job, matchScore }.
 */
export function generateDigest(preferences) {
  if (!preferences) return []
  const withScore = JOBS.map((job) => ({
    job,
    matchScore: computeMatchScore(job, preferences) ?? 0,
  }))
  withScore.sort((a, b) => {
    if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore
    return a.job.postedDaysAgo - b.job.postedDaysAgo
  })
  return withScore.slice(0, 10)
}

/**
 * Get today's digest from storage, or generate and store it.
 * Returns array of { job, matchScore }.
 */
export function getOrCreateDigestForToday() {
  const today = formatDate(new Date())
  const existing = getDigestForDate(today)
  if (existing && existing.length > 0) return existing
  const preferences = getPreferences()
  if (!preferences) return []
  const items = generateDigest(preferences)
  setDigestForDate(today, items)
  return items
}

/**
 * Force generate and store today's digest. Returns the new digest.
 */
export function generateAndStoreTodayDigest() {
  const preferences = getPreferences()
  if (!preferences) return []
  const items = generateDigest(preferences)
  setDigestForDate(new Date(), items)
  return items
}

export function getTodayFormattedDate() {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
