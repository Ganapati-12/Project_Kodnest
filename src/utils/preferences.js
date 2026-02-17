const STORAGE_KEY = 'jobTrackerPreferences'

const DEFAULT_PREFERENCES = {
  roleKeywords: '',
  preferredLocations: [],
  preferredMode: [],
  experienceLevel: '',
  skills: '',
  minMatchScore: 40,
}

export function getPreferences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_PREFERENCES, ...parsed }
  } catch {
    return null
  }
}

export function setPreferences(prefs) {
  const toStore = { ...DEFAULT_PREFERENCES, ...prefs }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore))
}

export function hasPreferences() {
  const p = getPreferences()
  return p != null
}

export { DEFAULT_PREFERENCES }
