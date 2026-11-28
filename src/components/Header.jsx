import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { nav, site } from '../data/site.js'
import { Heart, Mail, Menu, Phone, Close, ArrowRight } from './Icons.jsx'

function MobileMenu({ open, onClose }) {
  const firstLinkRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => firstLinkRef.current?.focus(), 120)
    return () => window.clearTimeout(timer)
  }, [open])

  return (
    <div
      id="mobile-menu"
      className={`mobile-menu ${open ? 'is-open' : ''}`}
      aria-hidden={!open}
      inert={open ? undefined : ''}
    >
      <nav className="mobile-menu__nav" aria-label="Mobile">
        {nav.map((item, index) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            ref={index === 0 ? firstLinkRef : undefined}
            className={({ isActive }) => `mobile-menu__link ${isActive ? 'is-active' : ''}`}
            style={{ transitionDelay: open ? `${80 + index * 45}ms` : '0ms' }}
            onClick={onClose}
          >
            <span className="mobile-menu__index">0{index + 1}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mobile-menu__footer">
        <a className="mobile-menu__contact" href={site.phoneHref}>
          <Phone /> {site.phone}
        </a>
        <a className="mobile-menu__contact" href={`mailto:${site.email}`}>
          <Mail /> {site.email}
        </a>
        <Link to="/properties" className="btn btn--gold mobile-menu__cta" onClick={onClose}>
          Browse Properties <ArrowRight />
        </Link>
      </div>
    </div>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { count } = useFavorites()

  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.classList.toggle('is-locked', menuOpen)
    return () => document.body.classList.remove('is-locked')
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onResize = () => {
      if (window.innerWidth > 1023) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [menuOpen])

  const solid = !isHome || scrolled || menuOpen

  return (
    <>
      <header className={`site-header ${solid ? 'is-solid' : ''} ${menuOpen ? 'is-menu-open' : ''}`}>
        <div className="container header-inner">
          <Logo />

          <nav className="nav-desktop" aria-label="Primary">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <Link
              to="/properties?saved=1"
              className="header-fav"
              aria-label={`Saved properties${count ? ` (${count})` : ''}`}
            >
              <Heart filled={count > 0} />
              {count > 0 && <span className="header-fav__count">{count}</span>}
            </Link>

            <a className="header-phone" href={site.phoneHref}>
              <Phone /> <span>{site.phone}</span>
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <Close /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
