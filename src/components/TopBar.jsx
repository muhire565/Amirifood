import './topbar.css'

const PHONE = '+256759417831'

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
        d="M20.1 3.9A10 10 0 0 0 3.2 18.5L2 22l3.7-1.2A10 10 0 0 0 22 13.9a10 10 0 0 0-1.9-10ZM12 20a8 8 0 0 1-4.1-1.1l-.3-.2-2.4.8.8-2.3-.2-.3A8 8 0 1 1 20 12a8 8 0 0 1-8 8Zm4.4-5.7c-.2-.1-1.3-.6-1.5-.7s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-1.9-1.2 7.1 7.1 0 0 1-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.5.2-.4c.1-.1.1-.3 0-.5l-.7-1.6c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3s-1 1-1 2.3 1 2.6 1.2 2.8 2 3 4.8 4.2c.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.3-.6 1.5-1.1.2-.5.2-1 0-1.1-.1-.1-.3-.2-.5-.3Z"
      />
    </svg>
  )
}

export default function TopBar() {
  return (
    <div className="topbar" aria-label="Top bar">
      <div className="topbar__inner">
        <div className="topbar__left">
          <a className="topbar__phone" href={`tel:${PHONE}`}>
            {PHONE}
          </a>
          <a
            className="topbar__wa"
            href="https://wa.me/256759417831"
            target="_blank"
            rel="noreferrer"
          >
            <IconWhatsApp className="topbar__icon" />
            WhatsApp
          </a>
        </div>

        <div className="topbar__right" aria-label="Social links">
          <a
            className="topbar__social topbar__social--fb"
            href="https://www.facebook.com/dictatoramir4/posts/food-is-ready-at-amiri-foods-restaurant/1197425765087436/"
            target="_blank"
            rel="noreferrer"
          >
            <IconFacebook className="topbar__icon" />
          </a>
          <a
            className="topbar__social topbar__social--ig"
            href="https://www.instagram.com/amiri_foods_restaurant_ug/"
            target="_blank"
            rel="noreferrer"
          >
            <IconInstagram className="topbar__icon" />
          </a>
          <a
            className="topbar__social topbar__social--x"
            href="#"
            aria-label="Twitter / X (add link)"
            target="_blank"
            rel="noreferrer"
          >
            <IconX className="topbar__icon" />
          </a>
        </div>
      </div>
    </div>
  )
}

