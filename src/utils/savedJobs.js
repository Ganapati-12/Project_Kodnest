const STORAGE_KEY = 'jobNotificationTracker_saved'

export function getSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveJobId(id) {
  const ids = getSavedIds()
  if (ids.includes(id)) return
  const next = [...ids, id]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
}

export function unsaveJobId(id) {
  const ids = getSavedIds().filter((s) => s !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
}

export function isSaved(id) {
  return getSavedIds().includes(id)
}
