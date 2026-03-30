import { useEffect, useMemo, useState } from 'react'
import './menu.css'

import fruitsImg from '../images/fruits.png'
import juiceImg from '../images/juice.png'
import plate1Img from '../images/plate1.png'
import plate2Img from '../images/plate2.png'

const categories = ['All', 'Mains', 'Sides', 'Drinks', 'Specials']

const menuItems = [
  {
    id: 1,
    name: 'Grilled Tilapia',
    category: 'Mains',
    price: 18000,
    img: plate1Img,
    desc: 'Fresh tilapia, grilled with African spices',
  },
  {
    id: 2,
    name: 'Beef Pilau',
    category: 'Mains',
    price: 15000,
    img: plate2Img,
    desc: 'Slow-cooked spiced rice with tender beef',
  },
  {
    id: 3,
    name: 'Matoke & Groundnut',
    category: 'Sides',
    price: 8000,
    img: fruitsImg,
    desc: 'Traditional banana stew in rich nut sauce',
  },
  {
    id: 4,
    name: 'Fresh Fruit Platter',
    category: 'Sides',
    price: 12000,
    img: fruitsImg,
    desc: 'Seasonal tropical fruits, beautifully arranged',
  },
  {
    id: 5,
    name: 'Mango Juice',
    category: 'Drinks',
    price: 5000,
    img: juiceImg,
    desc: 'Cold-pressed fresh mango, no additives',
  },
  {
    id: 6,
    name: 'Mixed Fruit Smoothie',
    category: 'Drinks',
    price: 7000,
    img: juiceImg,
    desc: 'Blended tropical fruits with a hint of ginger',
  },
  {
    id: 7,
    name: "Chef's Special Roast",
    category: 'Specials',
    price: 25000,
    img: plate1Img,
    desc: 'Weekend special — slow-roasted with herbs',
  },
  {
    id: 8,
    name: 'AMIRI Combo Platter',
    category: 'Specials',
    price: 30000,
    img: plate2Img,
    desc: 'A feast for two — rice, meat, salad & juice',
  },
]

function moneyUGX(v) {
  return `UGX ${Number(v).toLocaleString()}`
}

export default function Menu({ addToCart }) {
  const [active, setActive] = useState('All')
  const [toast, setToast] = useState(null)

  const items = useMemo(() => {
    if (active === 'All') return menuItems
    return menuItems.filter((m) => m.category === active)
  }, [active])

  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 1600)
    return () => window.clearTimeout(t)
  }, [toast])

  const onAdd = (item) => {
    addToCart(item)
    setToast({ text: '✅ Added to cart!' })
  }

  return (
    <section id="menu" className="section section--menu" aria-label="Menu">
      <div className="container" data-reveal>
        <div className="sectionHead">
          <div className="sectionLabel">✦ WHAT WE SERVE</div>
          <h2 className="sectionTitle">Our Signature Menu</h2>
        </div>

        <div className="menuTabs" role="tablist" aria-label="Menu categories">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`menuTab ${active === c ? 'is-active' : ''}`}
              onClick={() => setActive(c)}
              role="tab"
              aria-selected={active === c ? 'true' : 'false'}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="menuGrid">
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="menuCard"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="menuCard__imgWrap">
                <img className="menuCard__img" src={item.img} alt={item.name} />
              </div>
              <div className="menuCard__body">
                <div className="menuCard__topLine" />
                <div className="menuCard__name">{item.name}</div>
                <div className="menuCard__desc">{item.desc}</div>
                <div className="menuCard__price">{moneyUGX(item.price)}</div>
                <button type="button" className="menuCard__btn" onClick={() => onAdd(item)}>
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className={`toast ${toast ? 'toast--show' : ''}`} role="status" aria-live="polite">
        {toast?.text ?? ''}
      </div>
    </section>
  )
}

