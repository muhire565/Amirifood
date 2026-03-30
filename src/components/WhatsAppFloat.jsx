import { useEffect, useRef, useState } from 'react'
import './whatsapp-float.css'

import amiriLogo from '../images/amirilogo.png'

const WHATSAPP_URL =
  "https://wa.me/256759417831?text=Hi%20AMIRI%20FOODS%20Restaurant%2C%20I%27d%20like%20to%20place%20an%20order."

function IconWhatsApp(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M20.1 3.9A10 10 0 0 0 3.2 18.5L2 22l3.7-1.2A10 10 0 0 0 22 13.9a10 10 0 0 0-1.9-10ZM12 20a8 8 0 0 1-4.1-1.1l-.3-.2-2.4.8.8-2.3-.2-.3A8 8 0 1 1 20 12a8 8 0 0 1-8 8Zm4.4-5.7c-.2-.1-1.3-.6-1.5-.7s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-1.9-1.2 7.1 7.1 0 0 1-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.5.2-.4c.1-.1.1-.3 0-.5l-.7-1.6c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3s-1 1-1 2.3 1 2.6 1.2 2.8 2 3 4.8 4.2c.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.3-.6 1.5-1.1.2-.5.2-1 0-1.1-.1-.1-.3-.2-.5-.3Z"
      />
    </svg>
  )
}

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const onDown = (e) => {
      if (!wrapRef.current) return
      if (wrapRef.current.contains(e.target)) return
      setOpen(false)
    }

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    window.addEventListener('mousedown', onDown)
    window.addEventListener('touchstart', onDown, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('touchstart', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="waDock" ref={wrapRef}>
      <div className={`waCard ${open ? 'waCard--open' : ''}`} role="dialog" aria-label="WhatsApp chat preview">
        <div className="waCard__top">
          <div className="waCard__brand">
            <img className="waCard__logo" src={amiriLogo} alt="AMIRI logo" />
            <div>
              <div className="waCard__name">AMIRI FOODS Restaurant</div>
              <div className="waCard__sub">Typically replies within minutes</div>
            </div>
          </div>
          <button type="button" className="waCard__close" onClick={() => setOpen(false)} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="waCard__mid" aria-label="Message preview">
          <div className="waBubble">Hi, how can we help you today?</div>
        </div>

        <div className="waCard__bottom">
          <a className="waCard__cta" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            <IconWhatsApp className="waCard__ctaIcon" />
            WhatsApp Us
          </a>
          <div className="waCard__meta">
            <span className="waDot" aria-hidden="true" />
            Online <span className="waSep">|</span> Privacy policy
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`waFloat ${open ? 'waFloat--open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close WhatsApp preview' : 'Open WhatsApp preview'}
        title="WhatsApp Us"
      >
        <span className="waFloat__ring" aria-hidden="true" />
        <span className="waFloat__iconWrap" aria-hidden="true">
          <IconWhatsApp className="waFloat__icon" />
        </span>
        <span className="waFloat__label">WhatsApp Us</span>
      </button>
    </div>
  )
}

