import './about.css'

import amiriJpg from '../images/amiri.jpg'
import plate2Img from '../images/plate2.png'

export default function About({ scrollToId }) {
  return (
    <section id="about" className="section section--about" aria-label="About AMIRI">
      <div className="container about" data-reveal>
        <div className="about__media">
          <div className="about__imgWrap">
            <img className="about__img" src={amiriJpg} alt="AMIRI staff and kitchen team" />
            <div className="about__badge">Est. 2020 · Kampala</div>
            <img className="about__thumb" src={plate2Img} alt="Signature platter" />
          </div>
        </div>

        <div className="about__copy">
          <div className="sectionLabel">✦ OUR STORY</div>
          <h2 className="sectionTitle">More Than a Meal — It&apos;s a Memory</h2>
          <p className="sectionText">
            AMIRI Restaurant is a family-run home of authentic Ugandan halal local foods — crafted with fresh,
            locally sourced ingredients and served with pride. From the first aroma to the last bite, we aim to
            make every visit feel like a celebration.
          </p>
          <p className="sectionText">
            Whether you&apos;re dining in, ordering delivery, or planning a special event, our team brings warmth,
            consistency, and bold flavour that keeps Kampala coming back.
          </p>

          <ul className="about__features">
            <li>✔ 100% Halal Certified</li>
            <li>✔ Fresh Local Ingredients Daily</li>
            <li>✔ Outside Catering for All Events</li>
            <li>✔ Delivery Across Kampala</li>
          </ul>

          <button type="button" className="btn btn--gold about__cta" onClick={() => scrollToId('menu')}>
            View Our Menu
          </button>
        </div>
      </div>
    </section>
  )
}

