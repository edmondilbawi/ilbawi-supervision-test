import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <NavLink className="brand" to="/" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark" aria-hidden="true">C</span>
            <span className="brand-copy">
              <strong>Cedar Cafe</strong>
              <small>coffee · kitchen · community</small>
            </span>
          </NavLink>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-toggle-lines" aria-hidden="true" />
          </button>

          <nav
            id="primary-navigation"
            className={`site-nav${menuOpen ? ' open' : ''}`}
            aria-label="Primary navigation"
          >
            {navigation.map((item) => (
              <NavLink
                className="nav-link"
                end={item.to === '/'}
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="page">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Cedar Cafe</p>
          <p>Made slowly. Served warmly.</p>
        </div>
      </footer>
    </div>
  )
}
