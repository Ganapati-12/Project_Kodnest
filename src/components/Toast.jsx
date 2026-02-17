import { useState, useEffect } from 'react'

export function showToast(message) {
  window.dispatchEvent(new CustomEvent('kn-toast', { detail: { message } }))
}

export default function Toast() {
  const [message, setMessage] = useState(null)

  useEffect(() => {
    const handler = (e) => {
      setMessage(e.detail?.message || null)
      const t = setTimeout(() => setMessage(null), 2500)
      return () => clearTimeout(t)
    }
    window.addEventListener('kn-toast', handler)
    return () => window.removeEventListener('kn-toast', handler)
  }, [])

  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => setMessage(null), 2500)
    return () => clearTimeout(t)
  }, [message])

  if (!message) return null

  return (
    <div className="kn-toast" role="status" aria-live="polite">
      {message}
    </div>
  )
}
