import { useEffect, useMemo, useState } from 'react'
import './gallery.css'

import amiriJpg from '../images/amiri.jpg'
import fruitsImg from '../images/fruits.png'
import juiceImg from '../images/juice.png'
import plate1Img from '../images/plate1.png'
import plate2Img from '../images/plate2.png'

function IconZoom(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M10 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm8.3 12.9 3.4 3.4-1.4 1.4-3.4-3.4 1.4-1.4Z"
      />
    </svg>
  )
}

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

export default function Gallery() {
  const galleryImages = useMemo(
    () => [
      { img: plate1Img, span: 'tall', alt: 'Grilled plate' },
      { img: plate2Img, span: 'wide', alt: 'Rice platter' },
      { img: fruitsImg, span: 'tall', alt: 'Fruit bowl' },
      { img: juiceImg, span: 'normal', alt: 'Fresh juices' },
      { img: amiriJpg, span: 'wide', alt: 'AMIRI chef' },
      { img: plate1Img, span: 'normal', alt: 'Special dish' },
    ],
    [],
  )

  const [open, setOpen] = useState(false)
  const [idx, setIdx] = useState(0)

  const show = (i) => {
    setIdx(i)
    setOpen(true)
  }

  const close = () => setOpen(false)
  const prev = () => setIdx((i) => (i - 1 + galleryImages.length) % galleryImages.length)
  const next = () => setIdx((i) => (i + 1) % galleryImages.length)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, galleryImages.length])

  const active = galleryImages[idx]

  return (
    <section id="gallery" className="section section--gallery" aria-label="Gallery">
      <div className="container" data-reveal>
        <div className="sectionHead">
          <div className="sectionLabel">✦ OUR GALLERY</div>
          <h2 className="sectionTitle">A Feast for the Eyes</h2>
        </div>

        <div className="masonry">
          {galleryImages.map((g, i) => (
            <button
              key={`${g.alt}-${i}`}
              type="button"
              className={`masonryItem masonryItem--${g.span}`}
              onClick={() => show(i)}
              aria-label={`Open ${g.alt}`}
            >
              <img className="masonryItem__img" src={g.img} alt={g.alt} />
              <div className="masonryItem__overlay">
                <IconZoom className="masonryItem__zoom" />
                <div className="masonryItem__text">{g.alt}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {open ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">
          <button type="button" className="lightbox__backdrop" onClick={close} aria-label="Close lightbox" />
          <div className="lightbox__panel">
            <button type="button" className="lightbox__close" onClick={close} aria-label="Close">
              ✕
            </button>
            <button type="button" className="lightbox__nav lightbox__nav--left" onClick={prev} aria-label="Previous image">
              <IconArrowLeft className="lightbox__navIcon" />
            </button>
            <img className="lightbox__img" src={active.img} alt={active.alt} />
            <button type="button" className="lightbox__nav lightbox__nav--right" onClick={next} aria-label="Next image">
              <IconArrowRight className="lightbox__navIcon" />
            </button>
            <div className="lightbox__caption">{active.alt}</div>
          </div>
        </div>
      ) : null}
    </section>
  )
}

