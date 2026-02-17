import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  getTestChecklistState,
  setTestChecklistItem,
  resetTestChecklist,
  getTestsPassedCount,
  areAllTestsPassed,
  ITEM_KEYS,
} from '../utils/testChecklist'

const TEST_ITEMS = [
  { key: 't1', label: 'Preferences persist after refresh', howToTest: 'Save preferences in Settings, refresh the page, confirm they are still filled.' },
  { key: 't2', label: 'Match score calculates correctly', howToTest: 'Set role keywords in Settings. On Dashboard, confirm job cards show match score badges.' },
  { key: 't3', label: '"Show only matches" toggle works', howToTest: 'On Dashboard, enable "Show only jobs above my threshold". List should filter by min score.' },
  { key: 't4', label: 'Save job persists after refresh', howToTest: 'Save a job from Dashboard, refresh. Open Saved and confirm the job appears.' },
  { key: 't5', label: 'Apply opens in new tab', howToTest: 'Click Apply on any job card. Confirm the apply URL opens in a new tab.' },
  { key: 't6', label: 'Status update persists after refresh', howToTest: 'Change a job status to Applied/Rejected/Selected. Refresh. Confirm status is unchanged.' },
  { key: 't7', label: 'Status filter works correctly', howToTest: 'On Dashboard, use status dropdown (e.g. Applied). Only jobs with that status should show.' },
  { key: 't8', label: 'Digest generates top 10 by score', howToTest: 'Set preferences, go to Digest, click Generate. Confirm 10 jobs, ordered by match score.' },
  { key: 't9', label: 'Digest persists for the day', howToTest: 'Generate digest, refresh the page. Same digest should still be visible.' },
  { key: 't10', label: 'No console errors on main pages', howToTest: 'Open DevTools Console. Visit Dashboard, Saved, Digest, Settings. Confirm no errors.' },
]

export default function TestChecklistPage() {
  const [state, setState] = useState(getTestChecklistState)
  const passed = useMemo(() => Object.keys(state).filter((k) => state[k]).length, [state])
  const allPassed = passed === 10

  const handleToggle = (key, checked) => {
    setTestChecklistItem(key, checked)
    setState(getTestChecklistState())
  }

  const handleReset = () => {
    resetTestChecklist()
    setState(getTestChecklistState())
  }

  return (
    <div className="kn-page-content">
      <h1 className="kn-heading-1">Test Checklist</h1>
      <p className="kn-subtext">
        Verify all items before shipping. All 10 must pass to unlock Ship.
      </p>

      <div className="kn-test-summary">
        <p className="kn-test-summary__count">Tests Passed: {passed} / 10</p>
        {!allPassed && (
          <p className="kn-test-summary__warning">Resolve all issues before shipping.</p>
        )}
      </div>

      <div className="kn-test-actions">
        <button type="button" className="kn-btn kn-btn-secondary kn-btn--sm" onClick={handleReset}>
          Reset Test Status
        </button>
      </div>

      <ul className="kn-test-checklist">
        {TEST_ITEMS.map(({ key, label, howToTest }) => (
          <li key={key} className="kn-test-checklist__item">
            <label className="kn-test-checklist__label">
              <input
                type="checkbox"
                checked={state[key] || false}
                onChange={(e) => handleToggle(key, e.target.checked)}
                className="kn-checkbox"
              />
              <span className="kn-test-checklist__text">{label}</span>
            </label>
            {howToTest && (
              <span className="kn-test-checklist__tooltip" title={howToTest}>
                How to test
              </span>
            )}
          </li>
        ))}
      </ul>

      <div className="kn-test-ship-link">
        {allPassed ? (
          <Link to="/jt/08-ship" className="kn-btn kn-btn-primary">
            Go to Ship
          </Link>
        ) : (
          <span className="kn-btn kn-btn-secondary kn-btn--disabled" aria-disabled="true">
            Complete all 10 tests to unlock Ship
          </span>
        )}
      </div>
    </div>
  )
}
