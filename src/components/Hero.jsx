import { useEffect, useMemo, useState } from 'react'
import './hero.css'

import amiriJpg from '../images/amiri.jpg'
import fruitsImg from '../images/fruits.png'
import juiceImg from '../images/juice.png'
import plate1Img from '../images/plate1.png'
import plate2Img from '../images/plate2.png'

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

const slides = [
  { img: plate1Img, title: 'Authentic Halal Flavours', sub: 'Crafted with love, served with pride' },
  { img: plate2Img, title: 'Grilled to Perfection', sub: 'Bold spices, tender every time' },
  { img: fruitsImg, title: 'Fresh & Vibrant', sub: "Nature's finest on your plate" },
  { img: juiceImg, title: 'Refresh Your Soul', sub: 'Cold pressed, locally sourced' },
  { img: amiriJpg, title: 'Meet the AMIRI Family', sub: 'Passion in every dish we serve' },
]

export default function Hero({ scrollToId }) {
  const [index, setIndex] = useState(0)
  const [animKey, setAnimKey] = useState(0)

  useEffect(() => {
    const t = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000)
    return () => window.clearInterval(t)
  }, [])

  useEffect(() => {
    setAnimKey((k) => k + 1)
  }, [index])

  const go = (next) => {
    setIndex((i) => {
      const n = (i + next + slides.length) % slides.length
      return n
    })
  }

  const active = slides[index]
  const overlay = useMemo(
    () =>
      'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.75) 100%)',
    [],
  )

  return (
    <section id="home" className="hero" aria-label="AMIRI Hero">
      <div className="hero__stage" style={{ '--overlay': overlay }}>
        {slides.map((s, i) => (
          <div
            key={s.title}
            className={`hero__slide ${i === index ? 'is-active' : ''}`}
            aria-hidden={i === index ? 'false' : 'true'}
          >
            <img className="hero__img" src={s.img} alt={s.title} />
          </div>
        ))}

        <div className="hero__overlay" />

        <div className="hero__content">
          <div className="hero__badge" key={`badge-${animKey}`}>
            ✦ 100% HALAL CERTIFIED ✦
          </div>

          <h1 className="hero__title" key={`title-${animKey}`}>
            {active.title}
          </h1>
          <p className="hero__sub" key={`sub-${animKey}`}>
            {active.sub}
          </p>

          <div className="hero__ctaRow">
            <button type="button" className="btn btn--gold" onClick={() => scrollToId('menu')}>
              Explore Menu
            </button>
            <button type="button" className="btn btn--outline" onClick={() => scrollToId('order')}>
              Order Now
            </button>
            <a className="btn btn--ghost" href="tel:+256759417831">
              📞 Call Us
            </a>
          </div>
        </div>

        <button className="hero__nav hero__nav--left" type="button" onClick={() => go(-1)} aria-label="Previous slide">
          <IconArrowLeft className="hero__navIcon" />
        </button>
        <button className="hero__nav hero__nav--right" type="button" onClick={() => go(1)} aria-label="Next slide">
          <IconArrowRight className="hero__navIcon" />
        </button>

        <div className="hero__dots" aria-label="Slide indicators">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`hero__dot ${i === index ? 'is-active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="hero__statsWrap">
        <div className="hero__stats" data-reveal>
          <div className="statCard">
            <div className="statCard__icon">🍽️</div>
            <div className="statCard__text">500+ Dishes Served Daily</div>
          </div>
          <div className="statCard">
            <div className="statCard__icon">✅</div>
            <div className="statCard__text">100% Halal Certified</div>
          </div>
          <div className="statCard">
            <div className="statCard__icon">🚗</div>
            <div className="statCard__text">Fast Delivery Available</div>
          </div>
        </div>
      </div>
    </section>
  )
}

