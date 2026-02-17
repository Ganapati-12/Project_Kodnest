const STATUS_KEY = 'jobTrackerStatus'
const HISTORY_KEY = 'jobTrackerStatusHistory'
const HISTORY_MAX = 50

export const STATUS_VALUES = ['Not Applied', 'Applied', 'Rejected', 'Selected']

export function getStatus(jobId) {
  try {
    const raw = localStorage.getItem(STATUS_KEY)
    if (!raw) return 'Not Applied'
    const map = JSON.parse(raw)
    return map[jobId] || 'Not Applied'
  } catch {
    return 'Not Applied'
  }
}

export function getStatusMap() {
  try {
    const raw = localStorage.getItem(STATUS_KEY)
    if (!raw) return {}
    const map = JSON.parse(raw)
    return typeof map === 'object' ? map : {}
  } catch {
    return {}
  }
}

export function setStatus(jobId, status) {
  const map = getStatusMap()
  map[jobId] = status
  localStorage.setItem(STATUS_KEY, JSON.stringify(map))
  if (status !== 'Not Applied') {
    appendHistory({ jobId, status, changedAt: new Date().toISOString() })
  }
}

function appendHistory(entry) {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    const list = raw ? JSON.parse(raw) : []
    if (!Array.isArray(list)) return
    list.unshift(entry)
    const trimmed = list.slice(0, HISTORY_MAX)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed))
  } catch {
    // ignore
  }
}

export function getRecentStatusUpdates(limit = 10) {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    if (!raw) return []
    const list = JSON.parse(raw)
    if (!Array.isArray(list)) return []
    return list.slice(0, limit)
  } catch {
    return []
  }
}
