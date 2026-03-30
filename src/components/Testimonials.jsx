import { useEffect, useMemo, useState } from 'react'
import './testimonials.css'

function IconArrowLeft(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M14.7 6.3 13.3 4.9 6.2 12l7.1 7.1 1.4-1.4L9 12l5.7-5.7Z" />
    </svg>
  )
}
function IconArrowRight(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M9.3 17.7 10.7 19.1 17.8 12 10.7 4.9 9.3 6.3 15 12l-5.7 5.7Z" />
    </svg>
  )
}

const testimonials = [
  {
    name: 'Shallom Kawesi',
    role: 'Regular Customer',
    rating: 5,
    text: 'The beef pilau at AMIRI is absolutely unmatched in Kampala! The spices are perfect and the portions are generous. My whole family comes here every Friday.',
    avatar: 'S',
  },
  {
    name: 'Dr. Cephico',
    role: 'Event Organizer',
    rating: 5,
    text: "We hired AMIRI for our corporate event of 200 people. The food was delivered hot, on time, and every guest was asking for the caterer's contact. Highly recommend!",
    avatar: 'D',
  },
  {
    name: 'Mr. Kasuku 256',
    role: 'Food Blogger',
    rating: 5,
    text: 'As someone who reviews restaurants professionally, AMIRI stands out. The halal certification gives peace of mind, and the flavours are deeply authentic.',
    avatar: 'M',
  },
  {
    name: 'Mr. Hilllary',
    role: 'Wedding Client',
    rating: 5,
    text: 'They catered our nikah ceremony for 350 guests. From setup to serving, everything was flawless. The tilapia and matoke were crowd favourites!',
    avatar: 'M',
  },
  {
    name: 'AMIRI FOODS Restaurant',
    role: 'First-time Visitor',
    rating: 5,
    text: 'I ordered delivery for the first time and was blown away. Food arrived in 30 minutes, still piping hot, and the packaging was beautiful. AMIRI is now my go-to!',
    avatar: 'A',
  },
]

function useCardsPerView() {
  const [w, setW] = useState(typeof window === 'undefined' ? 1200 : window.innerWidth)
  useEffect(() => {
    const on = () => setW(window.innerWidth)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  if (w <= 768) return 1
  if (w <= 1024) return 2
  return 3
}

export default function Testimonials() {
  const perView = useCardsPerView()
  const [page, setPage] = useState(0)

  const pages = useMemo(() => {
    const out = []
    for (let i = 0; i < testimonials.length; i += perView) out.push(testimonials.slice(i, i + perView))
    return out
  }, [perView])

  useEffect(() => {
    setPage(0)
  }, [perView])

  useEffect(() => {
    const t = window.setInterval(() => setPage((p) => (p + 1) % pages.length), 3000)
    return () => window.clearInterval(t)
  }, [pages.length])

  const prev = () => setPage((p) => (p - 1 + pages.length) % pages.length)
  const next = () => setPage((p) => (p + 1) % pages.length)

  return (
    <section className="section section--testimonials" aria-label="Testimonials">
      <div className="container" data-reveal>
        <div className="sectionHead">
          <div className="sectionLabel">✦ TESTIMONIALS</div>
          <h2 className="sectionTitle">Loved by Kampala</h2>
        </div>

        <div className="tWrap">
          <button type="button" className="tNav" onClick={prev} aria-label="Previous testimonials">
            <IconArrowLeft className="tNav__icon" />
          </button>

          <div className="tViewport">
            <div className="tTrack" style={{ transform: `translateX(-${page * 100}%)` }}>
              {pages.map((group, idx) => (
                <div className="tPage" key={idx} aria-hidden={idx === page ? 'false' : 'true'}>
                  {group.map((t, i) => (
                    <article key={t.name} className={`tCard ${idx === page && i === 0 ? 'is-active' : ''}`}>
                      <div className="tCard__quote">“</div>
                      <div className="tCard__stars">{'⭐'.repeat(t.rating)}</div>
                      <div className="tCard__text">{t.text}</div>
                      <div className="tCard__footer">
                        <div className="tAvatar">{t.avatar}</div>
                        <div>
                          <div className="tName">{t.name}</div>
                          <div className="tRole">{t.role}</div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <button type="button" className="tNav" onClick={next} aria-label="Next testimonials">
            <IconArrowRight className="tNav__icon" />
          </button>
        </div>
      </div>
    </section>
  )
}

