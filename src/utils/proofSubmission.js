const STORAGE_KEY = 'jobTrackerProofSubmission'

const DEFAULT = {
  lovableProjectLink: '',
  githubRepositoryLink: '',
  deployedUrl: '',
}

export function isValidUrl(str) {
  if (!str || typeof str !== 'string') return false
  const trimmed = str.trim()
  if (!trimmed) return false
  try {
    const u = new URL(trimmed)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}

export function getProofSubmission() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT }
    const parsed = JSON.parse(raw)
    return { ...DEFAULT, ...parsed }
  } catch {
    return { ...DEFAULT }
  }
}

export function setProofSubmissionField(key, value) {
  const data = getProofSubmission()
  if (!Object.prototype.hasOwnProperty.call(DEFAULT, key)) return
  data[key] = value == null ? '' : String(value).trim()
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function getAllLinksValid() {
  const d = getProofSubmission()
  return (
    isValidUrl(d.lovableProjectLink) &&
    isValidUrl(d.githubRepositoryLink) &&
    isValidUrl(d.deployedUrl)
  )
}

export function getSubmissionText() {
  const d = getProofSubmission()
  return [
    '------------------------------------------',
    'Job Notification Tracker — Final Submission',
    '------------------------------------------',
    '',
    'Lovable Project:',
    d.lovableProjectLink || '(not provided)',
    '',
    'GitHub Repository:',
    d.githubRepositoryLink || '(not provided)',
    '',
    'Live Deployment:',
    d.deployedUrl || '(not provided)',
    '',
    'Core Features:',
    '- Intelligent match scoring',
    '- Daily digest simulation',
    '- Status tracking',
    '- Test checklist enforced',
    '------------------------------------------',
  ].join('\n')
}
