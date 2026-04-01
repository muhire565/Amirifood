import { useEffect, useMemo, useState } from 'react'
import './navbar.css'

import amiriLogo from '../images/amirilogo.png'

function IconBag(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M7 7V6a5 5 0 0 1 10 0v1h3v14H4V7h3Zm2 0h6V6a3 3 0 0 0-6 0v1Zm-3 2v10h14V9H6Z"
      />
    </svg>
  )
}

function IconMenu(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M4 7h16v2H4V7Zm0 8h16v2H4v-2Zm0-4h16v2H4v-2Z" />
    </svg>
  )
}

function IconClose(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3 1.4 1.4Z"
      />
    </svg>
  )
}

function IconFacebook(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V5a23 23 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.4V11H7.5v3H10v8h3.5Z"
      />
    </svg>
  )
}
function IconInstagram(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm11 1.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
      />
    </svg>
  )
}
function IconX(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.1l7.3-8.4L1 2h6.3l4.4 5.8L18.9 2Zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20Z"
      />
    </svg>
  )
}

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'catering', label: 'Catering' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({
  cartCount,
  setCartOpen,
  mobileMenuOpen,
  setMobileMenuOpen,
  scrollToId,
  onOpenAdmin,
  onBackHome,
  isAdminView,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const [badgeBump, setBadgeBump] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (cartCount <= 0) return
    setBadgeBump(true)
    const t = window.setTimeout(() => setBadgeBump(false), 450)
    return () => window.clearTimeout(t)
  }, [cartCount])

  useEffect(() => {
    const els = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean)
      .map((el) => ({ id: el.id, el }))

    if (els.length === 0) return

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length === 0) return
        visible.sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))
        setActiveId(visible[0].target.id)
      },
      { root: null, threshold: [0.35, 0.55, 0.75] },
    )

    for (const { el } of els) io.observe(el)
    return () => io.disconnect()
  }, [])

  const navClass = useMemo(
    () => `nav ${scrolled ? 'nav--scrolled' : ''} ${mobileMenuOpen ? 'nav--menu' : ''}`,
    [scrolled, mobileMenuOpen],
  )

  const go = (id) => {
    setMobileMenuOpen(false)
    scrollToId(id)
  }

  if (isAdminView) {
    return (
      <header className={`nav nav--scrolled`}>
        <div className="nav__inner">
          <button className="nav__brand" type="button" onClick={onBackHome} aria-label="Back to website">
            <img className="nav__logo" src={amiriLogo} alt="AMIRI Restaurant logo" />
            <span className="nav__brandText">AMIRI</span>
          </button>

          <div className="nav__actions">
            <button type="button" className="nav__adminBtn" onClick={onBackHome}>
              Back to Website
            </button>
          </div>
        </div>
      </header>
    )
  }

  return (
    <>
      <header className={navClass}>
        <div className="nav__inner">
          <button className="nav__brand" type="button" onClick={() => go('home')} aria-label="AMIRI home">
            <img className="nav__logo" src={amiriLogo} alt="AMIRI Restaurant logo" />
            <span className="nav__brandText">AMIRI</span>
          </button>

          <nav className="nav__links" aria-label="Primary navigation">
            {links.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`nav__link ${activeId === l.id ? 'is-active' : ''}`}
                onClick={() => go(l.id)}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="nav__actions">
            <button
              type="button"
              className="nav__cart"
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
            >
              <IconBag className="nav__cartIcon" />
              {cartCount > 0 ? (
                <span className={`nav__badge ${badgeBump ? 'is-bump' : ''}`}>{cartCount}</span>
              ) : null}
            </button>

            <button type="button" className="nav__order" onClick={() => go('order')}>
              Order Now
            </button>
            <button type="button" className="nav__adminBtn" onClick={onOpenAdmin}>
              Admin Login
            </button>

            <button
              type="button"
              className="nav__hamburger"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <IconClose className="nav__hamburgerIcon" /> : <IconMenu className="nav__hamburgerIcon" />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mnav ${mobileMenuOpen ? 'mnav--open' : ''}`} role="dialog" aria-modal="true">
        <div className="mnav__panel">
          <div className="mnav__links">
            {links.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`mnav__link ${activeId === l.id ? 'is-active' : ''}`}
                onClick={() => go(l.id)}
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="mnav__bottom">
            <div className="mnav__socialRow" aria-label="Social links">
              <a
                className="mnav__social mnav__social--fb"
                href="https://www.facebook.com/dictatoramir4/posts/food-is-ready-at-amiri-foods-restaurant/1197425765087436/"
                target="_blank"
                rel="noreferrer"
              >
                <IconFacebook className="mnav__socialIcon" />
              </a>
              <a
                className="mnav__social mnav__social--ig"
                href="https://www.instagram.com/amiri_foods_restaurant_ug/"
                target="_blank"
                rel="noreferrer"
              >
                <IconInstagram className="mnav__socialIcon" />
              </a>
              <a
                className="mnav__social mnav__social--x"
                href="#"
                aria-label="Twitter / X (add link)"
                target="_blank"
                rel="noreferrer"
              >
                <IconX className="mnav__socialIcon" />
              </a>
            </div>

            <button type="button" className="mnav__cta" onClick={() => go('order')}>
              Order Now
            </button>
            <button type="button" className="mnav__admin" onClick={onOpenAdmin}>
              Admin Login
            </button>
          </div>
        </div>

        <button
          type="button"
          className="mnav__backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close menu"
        />
      </div>
    </>
  )
}

