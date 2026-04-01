import { useEffect, useMemo, useState } from 'react'
import './adminportal.css'

// Replace with your Google Apps Script endpoint that returns JSON order rows.
const ORDERS_API_URL = 'https://script.google.com/macros/s/AKfycbxK9fmkLX8Vry4AIuzcUkaJTxEER5qh1TG6WUvlhDWdE7BFwgojIFaOchso6K1CVLbS/exec'

// Frontend-only guard (basic). Replace these values.
const ADMIN_USER = 'admin'
const ADMIN_PASS = 'amiri123'

function fetchJsonp(url, timeoutMs = 12000) {
  return new Promise((resolve, reject) => {
    const callbackName = `amiriOrdersCb_${Date.now()}_${Math.floor(Math.random() * 100000)}`
    const script = document.createElement('script')
    let timeoutId = null

    const cleanup = () => {
      if (timeoutId) window.clearTimeout(timeoutId)
      if (script.parentNode) script.parentNode.removeChild(script)
      try {
        delete window[callbackName]
      } catch {
        window[callbackName] = undefined
      }
    }

    window[callbackName] = (data) => {
      cleanup()
      resolve(data)
    }

    const sep = url.includes('?') ? '&' : '?'
    script.src = `${url}${sep}callback=${encodeURIComponent(callbackName)}`
    script.async = true
    script.onerror = () => {
      cleanup()
      reject(new Error('JSONP script load failed. Check API URL and Apps Script deployment.'))
    }

    timeoutId = window.setTimeout(() => {
      cleanup()
      reject(new Error('JSONP request timed out.'))
    }, timeoutMs)

    document.body.appendChild(script)
  })
}

function normalizeOrders(payload) {
  const raw = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.orders)
      ? payload.orders
      : Array.isArray(payload?.data)
        ? payload.data
        : []

  return raw.map((row, idx) => ({
    id:
      row.id ??
      row.rowId ??
      `${row.Timestamp ?? row.timestamp ?? ''}-${row.Phone ?? row.phone ?? ''}-${idx}`,
    timestamp: row.Timestamp ?? row.timestamp ?? '',
    name: row.Name ?? row.name ?? '',
    phone: row.Phone ?? row.phone ?? '',
    orderType: row['Order Type'] ?? row.orderType ?? '',
    items: row.Items ?? row.items ?? '',
    address: row.Address ?? row.address ?? '',
    time: row.Time ?? row.time ?? '',
    eventDate: row['Event Date'] ?? row.eventDate ?? '',
    guests: row.Guests ?? row.guests ?? '',
    notes: row.Notes ?? row.notes ?? '',
    cartSummary: row['Cart Summary'] ?? row.cartSummary ?? '',
    status: (row.Status ?? row.status ?? 'Pending').toString(),
  }))
}

export default function AdminPortal() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [loggedIn, setLoggedIn] = useState(() => sessionStorage.getItem('amiri_admin_auth') === '1')

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [actionBusyId, setActionBusyId] = useState('')
  const [fetchError, setFetchError] = useState('')
  const [notice, setNotice] = useState('')
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const byStatus =
      statusFilter === 'All'
        ? orders
        : orders.filter((o) => o.status.toLowerCase() === statusFilter.toLowerCase())

    if (!q) return byStatus
    return byStatus.filter((o) =>
      [o.name, o.phone, o.orderType, o.items, o.address, o.notes, o.cartSummary]
        .join(' ')
        .toLowerCase()
        .includes(q),
    )
  }, [orders, query, statusFilter])

  const pendingCount = useMemo(
    () => orders.filter((o) => o.status.toLowerCase() !== 'completed').length,
    [orders],
  )
  const completedCount = useMemo(
    () => orders.filter((o) => o.status.toLowerCase() === 'completed').length,
    [orders],
  )

  const fetchOrders = async () => {
    if (!loggedIn) return
    setLoading(true)
    setFetchError('')
    try {
      const data = await fetchJsonp(ORDERS_API_URL)
      const normalized = normalizeOrders(data)
      setOrders(normalized)
      setNotice('')
    } catch (err) {
      setFetchError(
        `Could not load orders. Check ORDERS_API_URL and Apps Script JSONP doGet output. ${err?.message ?? ''}`,
      )
    } finally {
      setLoading(false)
    }
  }

  const performOrderAction = async (action, order) => {
    setNotice('')
    setFetchError('')
    setActionBusyId(order.id)

    // Optimistic UI first
    let rollback = null
    if (action === 'complete') {
      rollback = order.status
      setOrders((prev) =>
        prev.map((o) => (o.id === order.id ? { ...o, status: 'Completed' } : o)),
      )
    }
    if (action === 'delete') {
      rollback = order
      setOrders((prev) => prev.filter((o) => o.id !== order.id))
    }

    try {
      const actionUrl =
        `${ORDERS_API_URL}?action=${encodeURIComponent(action)}` +
        `&id=${encodeURIComponent(order.id)}` +
        `&timestamp=${encodeURIComponent(order.timestamp || '')}` +
        `&phone=${encodeURIComponent(order.phone || '')}`

      const data = await fetchJsonp(actionUrl)
      if (data?.ok === false) {
        throw new Error(data?.error || 'Action failed on server')
      }
      setNotice(
        action === 'complete' ? 'Order marked as completed.' : 'Order deleted successfully.',
      )
    } catch (err) {
      // Rollback if Apps Script action endpoint is not available yet
      if (action === 'complete' && rollback !== null) {
        setOrders((prev) =>
          prev.map((o) => (o.id === order.id ? { ...o, status: rollback } : o)),
        )
      }
      if (action === 'delete' && rollback) {
        setOrders((prev) => [rollback, ...prev])
      }
      setFetchError(
        `Action "${action}" failed. Add action handling in Apps Script doGet(e). ${err?.message ?? ''}`,
      )
    } finally {
      setActionBusyId('')
    }
  }

  useEffect(() => {
    if (loggedIn) fetchOrders()
  }, [loggedIn])

  const onLogin = (e) => {
    e.preventDefault()
    setAuthError('')
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      sessionStorage.setItem('amiri_admin_auth', '1')
      setLoggedIn(true)
      setPassword('')
      return
    }
    setAuthError('Invalid admin credentials.')
  }

  const onLogout = () => {
    sessionStorage.removeItem('amiri_admin_auth')
    setLoggedIn(false)
    setOrders([])
    setUsername('')
    setPassword('')
    setAuthError('')
  }

  return (
    <section id="admin" className="section section--admin" aria-label="Admin portal">
      <div className="container">
        <div className="sectionHead">
          <div className="sectionLabel">✦ ADMIN PORTAL</div>
          <h2 className="sectionTitle">Orders Dashboard</h2>
        </div>

        {!loggedIn ? (
          <form className="adminLogin" onSubmit={onLogin}>
            <div className="adminLogin__title">Admin Login</div>
            <label className="adminField">
              <span>Username</span>
              <input value={username} onChange={(e) => setUsername(e.target.value)} type="text" required />
            </label>
            <label className="adminField">
              <span>Password</span>
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
            </label>
            <button type="submit" className="adminBtn">
              Login
            </button>
            {authError ? <div className="adminError">{authError}</div> : null}
          </form>
        ) : (
          <div className="adminPanel">
            <div className="adminKpis">
              <div className="kpiCard">
                <div className="kpiCard__label">Total Orders</div>
                <div className="kpiCard__value">{orders.length}</div>
              </div>
              <div className="kpiCard">
                <div className="kpiCard__label">Pending</div>
                <div className="kpiCard__value">{pendingCount}</div>
              </div>
              <div className="kpiCard">
                <div className="kpiCard__label">Completed</div>
                <div className="kpiCard__value">{completedCount}</div>
              </div>
            </div>

            <div className="adminPanel__top">
              <div className="adminMeta">
                <span className="adminMeta__chip">Logged in</span>
                <span className="adminMeta__count">{filtered.length} orders</span>
              </div>
              <div className="adminActions">
                <select
                  className="adminSelect"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                </select>
                <input
                  className="adminSearch"
                  type="text"
                  placeholder="Search name, phone, item..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button type="button" className="adminBtn adminBtn--ghost" onClick={fetchOrders} disabled={loading}>
                  {loading ? 'Refreshing...' : 'Refresh'}
                </button>
                <button type="button" className="adminBtn adminBtn--danger" onClick={onLogout}>
                  Logout
                </button>
              </div>
            </div>

            {notice ? <div className="adminNotice">{notice}</div> : null}
            {fetchError ? <div className="adminError">{fetchError}</div> : null}

            <div className="tableWrap">
              <table className="ordersTable">
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Type</th>
                    <th>Items</th>
                    <th>Address / Time</th>
                    <th>Event</th>
                    <th>Notes</th>
                    <th>Cart Summary</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={11} className="ordersTable__empty">
                        {loading ? 'Loading orders...' : 'No orders found.'}
                      </td>
                    </tr>
                  ) : (
                    filtered.map((o) => (
                      <tr key={o.id}>
                        <td>{o.timestamp || '-'}</td>
                        <td>{o.name || '-'}</td>
                        <td>{o.phone || '-'}</td>
                        <td>{o.orderType || '-'}</td>
                        <td>{o.items || '-'}</td>
                        <td>
                          <div>{o.address || '-'}</div>
                          <div className="mutedSmall">{o.time || ''}</div>
                        </td>
                        <td>
                          <div>{o.eventDate || '-'}</div>
                          <div className="mutedSmall">{o.guests ? `Guests: ${o.guests}` : ''}</div>
                        </td>
                        <td>{o.notes || '-'}</td>
                        <td>{o.cartSummary || '-'}</td>
                        <td>
                          <span
                            className={`statusBadge ${
                              o.status.toLowerCase() === 'completed'
                                ? 'statusBadge--done'
                                : 'statusBadge--pending'
                            }`}
                          >
                            {o.status}
                          </span>
                        </td>
                        <td>
                          <div className="rowActions">
                            <button
                              type="button"
                              className="rowBtn rowBtn--complete"
                              onClick={() => performOrderAction('complete', o)}
                              disabled={
                                actionBusyId === o.id || o.status.toLowerCase() === 'completed'
                              }
                            >
                              Complete
                            </button>
                            <button
                              type="button"
                              className="rowBtn rowBtn--delete"
                              onClick={() => performOrderAction('delete', o)}
                              disabled={actionBusyId === o.id}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="mobileOrders">
              {filtered.length === 0 ? (
                <div className="ordersTable__empty">{loading ? 'Loading orders...' : 'No orders found.'}</div>
              ) : (
                filtered.map((o) => (
                  <article key={`m-${o.id}`} className="orderCard">
                    <div className="orderCard__head">
                      <div className="orderCard__name">{o.name || 'Unknown Customer'}</div>
                      <span
                        className={`statusBadge ${
                          o.status.toLowerCase() === 'completed'
                            ? 'statusBadge--done'
                            : 'statusBadge--pending'
                        }`}
                      >
                        {o.status}
                      </span>
                    </div>
                    <div className="orderCard__row">
                      <strong>Phone:</strong> {o.phone || '-'}
                    </div>
                    <div className="orderCard__row">
                      <strong>Type:</strong> {o.orderType || '-'}
                    </div>
                    <div className="orderCard__row">
                      <strong>Items:</strong> {o.items || '-'}
                    </div>
                    <div className="orderCard__row">
                      <strong>Address/Time:</strong> {o.address || '-'} {o.time ? `• ${o.time}` : ''}
                    </div>
                    <div className="orderCard__row">
                      <strong>Event:</strong> {o.eventDate || '-'} {o.guests ? `• Guests: ${o.guests}` : ''}
                    </div>
                    <div className="orderCard__row">
                      <strong>Notes:</strong> {o.notes || '-'}
                    </div>
                    <div className="orderCard__row">
                      <strong>Cart:</strong> {o.cartSummary || '-'}
                    </div>
                    <div className="orderCard__row mutedSmall">{o.timestamp || '-'}</div>
                    <div className="rowActions">
                      <button
                        type="button"
                        className="rowBtn rowBtn--complete"
                        onClick={() => performOrderAction('complete', o)}
                        disabled={actionBusyId === o.id || o.status.toLowerCase() === 'completed'}
                      >
                        Complete
                      </button>
                      <button
                        type="button"
                        className="rowBtn rowBtn--delete"
                        onClick={() => performOrderAction('delete', o)}
                        disabled={actionBusyId === o.id}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

