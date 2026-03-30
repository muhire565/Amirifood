import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'

import TopBar from './components/TopBar.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Menu from './components/Menu.jsx'
import Catering from './components/Catering.jsx'
import Testimonials from './components/Testimonials.jsx'
import OrderForm from './components/OrderForm.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Cart from './components/Cart.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'

function App() {
  const [cartItems, setCartItems] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const addToCart = useCallback((item) => {
    setCartItems((prev) => {
      const existing = prev.find((p) => p.id === item.id)
      if (existing) {
        return prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + 1 } : p))
      }
      return [...prev, { ...item, qty: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((id) => {
    setCartItems((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const clearCart = useCallback(() => setCartItems([]), [])

  const setQty = useCallback((id, nextQty) => {
    setCartItems((prev) => {
      if (nextQty <= 0) return prev.filter((p) => p.id !== id)
      return prev.map((p) => (p.id === id ? { ...p, qty: nextQty } : p))
    })
  }, [])

  const cartCount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.qty, 0),
    [cartItems],
  )
  const cartTotal = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.price * i.qty, 0),
    [cartItems],
  )

  const scrollToId = useCallback((id) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const handleProceedToOrder = useCallback(() => {
    setCartOpen(false)
    scrollToId('order')
  }, [scrollToId])

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('[data-reveal]'))
    if (targets.length === 0) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.classList.add('visible')
        }
      },
      { threshold: 0.15 },
    )

    for (const el of targets) io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className="app">
      <TopBar />
      <Navbar
        cartCount={cartCount}
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        scrollToId={scrollToId}
      />

      <Cart
        open={cartOpen}
        setOpen={setCartOpen}
        cartItems={cartItems}
        cartTotal={cartTotal}
        setQty={setQty}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
        onProceed={handleProceedToOrder}
      />

      <main>
        <Hero scrollToId={scrollToId} />
        <About scrollToId={scrollToId} />
        <Menu addToCart={addToCart} />
        <Catering scrollToId={scrollToId} />
        <Testimonials />
        <OrderForm cartItems={cartItems} cartTotal={cartTotal} clearCart={clearCart} />
        <Gallery />
        <Contact />
      </main>

      <Footer scrollToId={scrollToId} />
      <WhatsAppFloat />
    </div>
  )
}

export default App
