import { useMemo, useState, useEffect } from 'react'
import { JOBS } from '../data/jobs'
import { getPreferences, setPreferences, DEFAULT_PREFERENCES } from '../utils/preferences'

const MODES = ['Remote', 'Hybrid', 'Onsite']
const EXPERIENCE_OPTIONS = ['Fresher', '0-1', '1-3', '3-5']

export default function SettingsPage() {
  const [roleKeywords, setRoleKeywords] = useState(DEFAULT_PREFERENCES.roleKeywords)
  const [preferredLocations, setPreferredLocations] = useState(DEFAULT_PREFERENCES.preferredLocations)
  const [preferredMode, setPreferredMode] = useState(DEFAULT_PREFERENCES.preferredMode)
  const [experienceLevel, setExperienceLevel] = useState(DEFAULT_PREFERENCES.experienceLevel)
  const [skills, setSkills] = useState(DEFAULT_PREFERENCES.skills)
  const [minMatchScore, setMinMatchScore] = useState(DEFAULT_PREFERENCES.minMatchScore)
  const [saved, setSaved] = useState(false)

  const locations = useMemo(() => {
    const set = new Set(JOBS.map((j) => j.location).filter(Boolean))
    return Array.from(set).sort()
  }, [])

  useEffect(() => {
    const p = getPreferences()
    if (p) {
      setRoleKeywords(p.roleKeywords ?? '')
      setPreferredLocations(Array.isArray(p.preferredLocations) ? p.preferredLocations : [])
      setPreferredMode(Array.isArray(p.preferredMode) ? p.preferredMode : [])
      setExperienceLevel(p.experienceLevel ?? '')
      setSkills(p.skills ?? '')
      setMinMatchScore(typeof p.minMatchScore === 'number' ? p.minMatchScore : 40)
    }
  }, [])

  const handleModeToggle = (mode) => {
    setPreferredMode((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    )
  }

  const handleSave = () => {
    setPreferences({
      roleKeywords,
      preferredLocations,
      preferredMode,
      experienceLevel,
      skills,
      minMatchScore,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="kn-page-content">
      <h1 className="kn-heading-1">Settings</h1>
      <p className="kn-subtext">
        Configure your job preferences. Saved to this device.
      </p>
      <div className="kn-card">
        <h2 className="kn-card__title">Preferences</h2>
        <div className="kn-field">
          <label className="kn-field__label" htmlFor="role-keywords">
            Role keywords
          </label>
          <input
            id="role-keywords"
            type="text"
            className="kn-input"
            placeholder="e.g. React, Backend, SDE Intern"
            value={roleKeywords}
            onChange={(e) => setRoleKeywords(e.target.value)}
            aria-describedby="role-keywords-hint"
          />
          <span id="role-keywords-hint" className="kn-field__hint">Comma-separated</span>
        </div>
        <div className="kn-field">
          <label className="kn-field__label" htmlFor="preferred-locations">
            Preferred locations
          </label>
          <select
            id="preferred-locations"
            multiple
            size={5}
            className="kn-select kn-select--multiple"
            value={preferredLocations}
            onChange={(e) => {
              const selected = Array.from(e.target.selectedOptions, (o) => o.value)
              setPreferredLocations(selected)
            }}
            aria-describedby="locations-hint"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
          <span id="locations-hint" className="kn-field__hint">Hold Ctrl/Cmd to select multiple</span>
        </div>
        <div className="kn-field">
          <span className="kn-field__label">Preferred mode</span>
          <div className="kn-checkbox-group" role="group" aria-label="Preferred mode">
            {MODES.map((m) => (
              <label key={m} className="kn-checkbox-label">
                <input
                  type="checkbox"
                  checked={preferredMode.includes(m)}
                  onChange={() => handleModeToggle(m)}
                  className="kn-checkbox"
                />
                <span>{m}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="kn-field">
          <label className="kn-field__label" htmlFor="experience">
            Experience level
          </label>
          <select
            id="experience"
            className="kn-select"
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
          >
            <option value="">Any</option>
            {EXPERIENCE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div className="kn-field">
          <label className="kn-field__label" htmlFor="skills">
            Skills
          </label>
          <input
            id="skills"
            type="text"
            className="kn-input"
            placeholder="e.g. React, Java, SQL"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            aria-describedby="skills-hint"
          />
          <span id="skills-hint" className="kn-field__hint">Comma-separated</span>
        </div>
        <div className="kn-field">
          <label className="kn-field__label" htmlFor="min-match-score">
            Minimum match score: {minMatchScore}
          </label>
          <input
            id="min-match-score"
            type="range"
            min={0}
            max={100}
            value={minMatchScore}
            onChange={(e) => setMinMatchScore(Number(e.target.value))}
            className="kn-slider"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={minMatchScore}
          />
        </div>
        <div className="kn-field">
          <button type="button" className="kn-btn kn-btn-primary" onClick={handleSave}>
            {saved ? 'Saved' : 'Save preferences'}
          </button>
        </div>
      </div>
    </div>
  )
}
