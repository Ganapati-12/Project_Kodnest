/**
 * Deterministic match score (0–100) per specification.
 * +25 roleKeyword in title, +15 in description, +15 location, +10 mode, +10 experience,
 * +15 skills overlap, +5 postedDaysAgo<=2, +5 source LinkedIn. Cap 100.
 */
export function computeMatchScore(job, preferences) {
  if (!preferences) return null
  let score = 0

  const roleKeywords = (preferences.roleKeywords || '')
    .split(',')
    .map((k) => k.trim().toLowerCase())
    .filter(Boolean)
  const titleLower = (job.title || '').toLowerCase()
  const descLower = (job.description || '').toLowerCase()

  if (roleKeywords.length > 0) {
    if (roleKeywords.some((k) => titleLower.includes(k))) score += 25
    if (roleKeywords.some((k) => descLower.includes(k))) score += 15
  }

  const prefLocs = preferences.preferredLocations || []
  if (prefLocs.length > 0 && job.location && prefLocs.includes(job.location)) score += 15

  const prefMode = preferences.preferredMode || []
  if (prefMode.length > 0 && job.mode && prefMode.includes(job.mode)) score += 10

  if (preferences.experienceLevel && job.experience === preferences.experienceLevel) score += 10

  const userSkills = (preferences.skills || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
  const jobSkills = (job.skills || []).map((s) => (s || '').toLowerCase())
  if (userSkills.length > 0 && jobSkills.some((js) => userSkills.some((us) => js.includes(us) || us.includes(js)))) score += 15

  if (job.postedDaysAgo != null && job.postedDaysAgo <= 2) score += 5
  if (job.source === 'LinkedIn') score += 5

  return Math.min(100, score)
}

/**
 * Extract numeric value for salary sort (first number in salaryRange).
 * e.g. "3–5 LPA" -> 3, "₹30k–₹50k" -> 30, "10–18 LPA" -> 10
 */
export function getSalarySortValue(salaryRange) {
  if (!salaryRange || typeof salaryRange !== 'string') return 0
  const match = salaryRange.match(/(\d+)/)
  if (!match) return 0
  let n = Number(match[1])
  const lower = salaryRange.toLowerCase()
  if (lower.includes('k') && n < 100) n *= 1000
  return n
}
