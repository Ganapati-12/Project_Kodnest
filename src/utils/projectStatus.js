import { areAllTestsPassed } from './testChecklist'
import { getAllLinksValid } from './proofSubmission'
import { getPreferences } from './preferences'
import { getSavedIds } from './savedJobs'
import { getDigestForDate } from './digest'
import { getStatusMap } from './status'

/** Not Started | In Progress | Shipped. Shipped only when all 3 links + all 10 tests passed. */
export function getProjectStatus() {
  const linksOk = getAllLinksValid()
  const testsOk = areAllTestsPassed()
  if (linksOk && testsOk) return 'Shipped'
  const hasProgress = linksOk || testsOk || getStepCompletionSummary().some((s) => s.completed)
  return hasProgress ? 'In Progress' : 'Not Started'
}

/** 8 steps derived from existing app state (no new logic). */
export function getStepCompletionSummary() {
  const prefs = getPreferences()
  const savedIds = getSavedIds()
  const digestToday = getDigestForDate(new Date())
  const statusMap = getStatusMap()
  const hasNonDefaultStatus = Object.values(statusMap).some((s) => s && s !== 'Not Applied')

  return [
    { id: 1, label: 'Preferences configured', completed: !!prefs },
    { id: 2, label: 'Match score calculated', completed: !!prefs },
    { id: 3, label: 'Show only matches toggle', completed: !!prefs },
    { id: 4, label: 'Save job persists', completed: savedIds.length > 0 },
    { id: 5, label: 'Digest generated', completed: !!(digestToday && digestToday.length > 0) },
    { id: 6, label: 'Status tracking', completed: hasNonDefaultStatus },
    { id: 7, label: 'Test checklist passed', completed: areAllTestsPassed() },
    { id: 8, label: 'Artifacts submitted', completed: getAllLinksValid() },
  ]
}
