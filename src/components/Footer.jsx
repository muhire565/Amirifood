import './footer.css'

import amiriLogo from '../images/amirilogo.png'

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
function IconWhatsApp(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M20.1 3.9A10 10 0 0 0 3.2 18.5L2 22l3.7-1.2A10 10 0 0 0 22 13.9a10 10 0 0 0-1.9-10ZM12 20a8 8 0 0 1-4.1-1.1l-.3-.2-2.4.8.8-2.3-.2-.3A8 8 0 1 1 20 12a8 8 0 0 1-8 8Z"
      />
    </svg>
  )
}

function IconYouTube(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M21.7 8.2a3 3 0 0 0-2.1-2.1C17.8 5.6 12 5.6 12 5.6s-5.8 0-7.6.5A3 3 0 0 0 2.3 8.2 31.1 31.1 0 0 0 1.8 12c0 1.2.1 2.5.5 3.8a3 3 0 0 0 2.1 2.1c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a3 3 0 0 0 2.1-2.1c.4-1.3.5-2.6.5-3.8 0-1.2-.1-2.5-.5-3.8ZM10.4 14.9V9.1L15.6 12l-5.2 2.9Z"
      />
    </svg>
  )
}

const quickLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'catering', label: 'Catering' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
  { id: 'order', label: 'Order' },
]

export default function Footer({ scrollToId }) {
  return (
    <footer className="footer" aria-label="Footer">
      <div className="footer__top">
        <div className="container footer__grid">
          <div className="footer__brand">
            <div className="footer__brandRow">
              <img className="footer__logo" src={amiriLogo} alt="AMIRI Restaurant logo" />
              <div>
                <div className="footer__name">AMIRI Restaurant</div>
                <div className="footer__tag">HOME OF HALAL LOCAL FOODS &amp; OUTSIDE CATERING</div>
              </div>
            </div>
            <p className="footer__desc">
              Warm hospitality, bold flavours, and halal-certified local foods — crafted daily in Kampala.
            </p>
            <div className="footer__social" aria-label="Social links">
              <a
                className="footer__socialBtn footer__socialBtn--fb"
                href="https://www.facebook.com/dictatoramir4/posts/food-is-ready-at-amiri-foods-restaurant/1197425765087436/"
                target="_blank"
                rel="noreferrer"
              >
                <IconFacebook className="footer__socialIcon" />
              </a>
              <a
                className="footer__socialBtn footer__socialBtn--ig"
                href="https://www.instagram.com/amiri_foods_restaurant_ug/"
                target="_blank"
                rel="noreferrer"
              >
                <IconInstagram className="footer__socialIcon" />
              </a>
              <a
                className="footer__socialBtn footer__socialBtn--x"
                href="#"
                aria-label="Twitter / X (add link)"
                target="_blank"
                rel="noreferrer"
              >
                <IconX className="footer__socialIcon" />
              </a>
              <a
                className="footer__socialBtn footer__socialBtn--yt"
                href="https://www.youtube.com/@chef_amiri_mutebi"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <IconYouTube className="footer__socialIcon" />
              </a>
              <a
                className="footer__socialBtn footer__socialBtn--wa"
                href="https://wa.me/256759417831"
                target="_blank"
                rel="noreferrer"
              >
                <IconWhatsApp className="footer__socialIcon" />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <div className="footer__head">Quick Links</div>
            <div className="footer__links">
              {quickLinks.map((l) => (
                <button key={l.id} type="button" className="footer__link" onClick={() => scrollToId(l.id)}>
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <div className="footer__head">Contact</div>
            <div className="footer__contact">
              <div>Kampala, Uganda</div>
              <a href="tel:+256759417831">+256759417831</a>
              <a href="https://wa.me/256759417831" target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </div>
            <a
              className="footer__waCta"
              href="https://wa.me/256759417831?text=Hi%20AMIRI%2C%20I%27d%20like%20to%20place%20an%20order"
              target="_blank"
              rel="noreferrer"
            >
              Order via WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottomRow">
          <div>© 2025 AMIRI Restaurant. All Rights Reserved.</div>
          <div className="footer__muted">Designed with love for Halal Food Lovers</div>
        </div>
      </div>
    </footer>
  )
}

