import { useMemo, useState } from 'react'
import './orderform.css'

/*
 GOOGLE SHEET INTEGRATION SETUP:
 1. Create a Google Sheet with these columns:
    Timestamp | Name | Phone | Order Type | Items | Address | Time | Event Date | Guests | Notes | Cart Summary

 2. Go to Extensions > Apps Script, paste this code:
    function doPost(e) {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
      const d = e.parameter;
      sheet.appendRow([new Date(), d.name, d.phone, d.orderType, d.items,
                       d.address, d.time, d.eventDate, d.guests, d.notes, d.cartSummary]);
      return ContentService.createTextOutput("OK");
    }

 3. Deploy > New Deployment > Web App
    - Execute as: Me
    - Who has access: Anyone
 4. Copy the deployment URL and replace YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL below
*/
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbxK9fmkLX8Vry4AIuzcUkaJTxEER5qh1TG6WUvlhDWdE7BFwgojIFaOchso6K1CVLbS/exec'

function moneyUGX(v) {
  return `UGX ${Number(v).toLocaleString()}`
}

export default function OrderForm({ cartItems, cartTotal, clearCart }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [orderType, setOrderType] = useState('Delivery')
  const [items, setItems] = useState('')
  const [address, setAddress] = useState('')
  const [time, setTime] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [guests, setGuests] = useState('')
  const [notes, setNotes] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null) // 'ok' | 'err'
  const [errors, setErrors] = useState({})
  const [cartOpen, setCartOpen] = useState(true)

  const cartSummary = useMemo(() => {
    if (!cartItems || cartItems.length === 0) return ''
    const lines = cartItems.map((i) => `${i.name} x${i.qty} (${moneyUGX(i.price)})`)
    return `${lines.join(' | ')} | TOTAL: ${moneyUGX(cartTotal)}`
  }, [cartItems, cartTotal])

  const needsAddress = orderType === 'Delivery'
  const needsTime = orderType === 'Delivery' || orderType === 'Pickup'
  const needsEvent = orderType === 'Catering Event'

  const validate = () => {
    const e = {}
    if (!name.trim()) e.name = true
    if (!phone.trim()) e.phone = true
    if (!items.trim() && cartItems.length === 0) e.items = true
    if (needsAddress && !address.trim()) e.address = true
    if (needsTime && !time.trim()) e.time = true
    if (needsEvent && !eventDate.trim()) e.eventDate = true
    if (needsEvent && (!String(guests).trim() || Number(guests) <= 0)) e.guests = true
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    setStatus(null)
    if (!validate()) return

    setSubmitting(true)
    try {
      const formData = new URLSearchParams({
        name,
        phone,
        orderType,
        items: items || '(Using cart summary)',
        address: needsAddress ? address : '',
        time: needsTime ? time : '',
        eventDate: needsEvent ? eventDate : '',
        guests: needsEvent ? String(guests) : '',
        notes,
        cartSummary,
      })

      const res = await fetch(SHEET_URL, { method: 'POST', body: formData })
      if (!res.ok) throw new Error('Request failed')

      setStatus('ok')
      setName('')
      setPhone('')
      setItems('')
      setAddress('')
      setTime('')
      setEventDate('')
      setGuests('')
      setNotes('')
    } catch {
      setStatus('err')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="order" className="section section--order" aria-label="Order form">
      <div className="container" data-reveal>
        <div className="sectionHead">
          <div className="sectionLabel">✦ PLACE YOUR ORDER</div>
          <h2 className="sectionTitle">Ready to Eat? Order Now</h2>
          <p className="sectionText sectionText--center">
            Fill the form — we&apos;ll confirm via WhatsApp or call within minutes
          </p>
        </div>

        <div className="orderCard">
          {cartItems.length > 0 ? (
            <div className="cartSummary">
              <button type="button" className="cartSummary__toggle" onClick={() => setCartOpen((v) => !v)}>
                🛒 Your Cart Summary <span className="cartSummary__chev">{cartOpen ? '▾' : '▸'}</span>
              </button>
              {cartOpen ? (
                <div className="cartSummary__body">
                  <div className="cartSummary__list">
                    {cartItems.map((i) => (
                      <div className="cartSummary__row" key={i.id}>
                        <div className="cartSummary__name">
                          {i.name} <span className="cartSummary__qty">×{i.qty}</span>
                        </div>
                        <div className="cartSummary__price">{moneyUGX(i.price * i.qty)}</div>
                      </div>
                    ))}
                  </div>
                  <div className="cartSummary__total">
                    <span>Total</span>
                    <span className="cartSummary__totalVal">{moneyUGX(cartTotal)}</span>
                  </div>
                  <button type="button" className="cartSummary__clear" onClick={clearCart}>
                    Clear Cart
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}

          <form className="orderForm" onSubmit={onSubmit}>
            <div className="grid2">
              <label className="field">
                <span className="field__label">Full Name *</span>
                <input
                  className={`field__input ${errors.name ? 'is-error' : ''}`}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  placeholder="Your name"
                  required
                />
              </label>
              <label className="field">
                <span className="field__label">Phone Number *</span>
                <input
                  className={`field__input ${errors.phone ? 'is-error' : ''}`}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                  placeholder="+256..."
                  required
                />
              </label>
            </div>

            <div className="field">
              <span className="field__label">Order Type *</span>
              <div className="radioRow" role="radiogroup" aria-label="Order type">
                {['Delivery', 'Pickup', 'Catering Event'].map((t) => (
                  <label className={`radioPill ${orderType === t ? 'is-active' : ''}`} key={t}>
                    <input
                      type="radio"
                      name="orderType"
                      value={t}
                      checked={orderType === t}
                      onChange={() => setOrderType(t)}
                    />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </div>

            <label className="field">
              <span className="field__label">Menu Items *</span>
              <textarea
                className={`field__input field__textarea ${errors.items ? 'is-error' : ''}`}
                value={items}
                onChange={(e) => setItems(e.target.value)}
                placeholder="Describe what you'd like to order..."
                rows={4}
              />
              {cartItems.length > 0 ? (
                <div className="hint">Tip: You can leave this empty if you added items to the cart.</div>
              ) : null}
            </label>

            {needsAddress ? (
              <label className="field">
                <span className="field__label">Delivery Address *</span>
                <input
                  className={`field__input ${errors.address ? 'is-error' : ''}`}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  type="text"
                  placeholder="Area / landmark"
                />
              </label>
            ) : null}

            {needsTime ? (
              <label className="field">
                <span className="field__label">Preferred Time *</span>
                <input
                  className={`field__input ${errors.time ? 'is-error' : ''}`}
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  type="time"
                />
              </label>
            ) : null}

            {needsEvent ? (
              <div className="grid2">
                <label className="field">
                  <span className="field__label">Event Date *</span>
                  <input
                    className={`field__input ${errors.eventDate ? 'is-error' : ''}`}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    type="date"
                  />
                </label>
                <label className="field">
                  <span className="field__label">Guest Count *</span>
                  <input
                    className={`field__input ${errors.guests ? 'is-error' : ''}`}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    type="number"
                    min={1}
                    placeholder="e.g. 200"
                  />
                </label>
              </div>
            ) : null}

            <label className="field">
              <span className="field__label">Special Instructions</span>
              <textarea
                className="field__input field__textarea"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional notes..."
                rows={3}
              />
            </label>

            <button type="submit" className="orderSubmit" disabled={submitting}>
              {submitting ? <span className="spinner" aria-hidden="true" /> : null}
              🍽️ Send My Order
            </button>

            {status === 'ok' ? (
              <div className="orderMsg orderMsg--ok">✅ Order Received! We&apos;ll WhatsApp you shortly.</div>
            ) : null}
            {status === 'err' ? (
              <div className="orderMsg orderMsg--err">
                Something went wrong. Please call us directly: <a href="tel:+256759417831">+256759417831</a>
              </div>
            ) : null}

            <div className="waQuick">
              <div className="waQuick__label">💬 Or Order via WhatsApp</div>
              <a
                className="waQuick__btn"
                href="https://wa.me/256759417831?text=Hi%20AMIRI%2C%20I%27d%20like%20to%20place%20an%20order"
                target="_blank"
                rel="noreferrer"
              >
                Open WhatsApp
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

