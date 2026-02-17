import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/saved', label: 'Saved' },
  { path: '/digest', label: 'Digest' },
  { path: '/settings', label: 'Settings' },
  { path: '/proof', label: 'Proof' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="kn-nav">
      <button
        className={`kn-nav__toggle ${open ? 'kn-nav__toggle--open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle navigation"
      >
        <span className="kn-nav__toggle-icon" />
      </button>
      <ul className={`kn-nav__list ${open ? 'kn-nav__list--open' : ''}`}>
        {navItems.map(({ path, label }) => (
          <li key={path} className="kn-nav__item">
            <NavLink
              to={path}
              className={({ isActive }) =>
                `kn-nav__link ${isActive ? 'kn-nav__link--active' : ''}`
              }
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
