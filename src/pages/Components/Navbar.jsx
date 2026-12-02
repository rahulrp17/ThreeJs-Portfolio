import React, { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import RR from '../../assets/images/RR.png'
import './Navbar.css'

const LINKS = [
  { to: '/', label: 'Home', index: '01' },
  { to: '/about', label: 'About', index: '02' },
  { to: '/projects', label: 'Projects', index: '03' },
  { to: '/services', label: 'Services', index: '04' },
  { to: '/contact', label: 'Contact', index: '05' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()
  const toggleRef = useRef(null)
  const panelRef = useRef(null)
  // close the menu whenever the route changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // close automatically if the viewport grows past the mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)')
    const onChange = (event) => {
      if (event.matches) setIsOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // escape to close, lock page scroll, move focus into the panel
  useEffect(() => {
    if (!isOpen) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        toggleRef.current?.focus()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)

    const focusTimer = window.setTimeout(() => {
      panelRef.current?.querySelector('.mobile-nav-close')?.focus()
    }, 160)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(focusTimer)
    }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <>
      <header
        className={`site-header${pathname === "/" ? "" : " site-header--solid"}`}
      >
        <NavLink to="/" className="site-brand" aria-label="Rahul — home">
          <img src={RR} alt="Rahul" />
        </NavLink>

        <nav className="site-nav" aria-label="Primary">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `site-nav-link${isActive ? ' is-active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className={`nav-burger${isOpen ? ' is-open' : ''}`}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div className={`mobile-nav${isOpen ? ' is-open' : ''}`}>
        <div
          className="mobile-nav-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />

        <aside
          id="mobile-menu"
          ref={panelRef}
          className="mobile-nav-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="mobile-nav-head">
            <span className="mobile-nav-kicker">Menu</span>
            <button
              type="button"
              className="mobile-nav-close"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav className="mobile-nav-links" aria-label="Mobile primary">
            {LINKS.map((link) => (
              <div className="mobile-nav-item" key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `mobile-nav-link${isActive ? ' is-active' : ''}`
                  }
                >
                  <span className="mobile-nav-index">{link.index}</span>
                  <span className="mobile-nav-label">{link.label}</span>
                  <svg
                    className="mobile-nav-arrow"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12h13M13 6l6 6-6 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </NavLink>
              </div>
            ))}
          </nav>

          <div className="mobile-nav-footer">
            <p className="mobile-nav-status">
              <span className="mobile-nav-dot" aria-hidden="true" />
              Available for work
            </p>
            <NavLink to="/contact" className="mobile-nav-cta" onClick={closeMenu}>
              Let&apos;s Talk
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  d="M5 12h13M13 6l6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </NavLink>
          </div>
        </aside>
      </div>
    </>
  )
}

export default Navbar
