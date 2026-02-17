const STORAGE_KEY = 'jobTrackerTestChecklist'

const DEFAULT_STATE = {
  t1: false,
  t2: false,
  t3: false,
  t4: false,
  t5: false,
  t6: false,
  t7: false,
  t8: false,
  t9: false,
  t10: false,
}

const ITEM_KEYS = ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't9', 't10']

export function getTestChecklistState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_STATE }
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_STATE, ...parsed }
  } catch {
    return { ...DEFAULT_STATE }
  }
}

export function setTestChecklistItem(key, checked) {
  const state = getTestChecklistState()
  if (!ITEM_KEYS.includes(key)) return
  state[key] = !!checked
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function resetTestChecklist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STATE))
}

export function getTestsPassedCount() {
  const state = getTestChecklistState()
  return ITEM_KEYS.filter((k) => state[k]).length
}

export function areAllTestsPassed() {
  return getTestsPassedCount() === 10
}

export { ITEM_KEYS, DEFAULT_STATE }
