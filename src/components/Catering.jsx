import './catering.css'

import plate1Img from '../images/plate1.png'

export default function Catering({ scrollToId }) {
  return (
    <section id="catering" className="section section--catering" aria-label="Outside catering">
      <div className="container catering" data-reveal>
        <div className="catering__copy">
          <div className="sectionLabel">✦ OUTSIDE CATERING</div>
          <h2 className="sectionTitle">We Come to You</h2>
          <p className="sectionText">
            AMIRI handles food for weddings, corporate events, birthdays, and community gatherings — with halal
            assurance, beautiful presentation, and reliable delivery across Kampala.
          </p>

          <div className="catering__grid">
            <div className="cateringFeat">
              <div className="cateringFeat__icon">🤝</div>
              <div className="cateringFeat__label">Weddings</div>
            </div>
            <div className="cateringFeat">
              <div className="cateringFeat__icon">🏢</div>
              <div className="cateringFeat__label">Corporate Events</div>
            </div>
            <div className="cateringFeat">
              <div className="cateringFeat__icon">🎂</div>
              <div className="cateringFeat__label">Birthday Parties</div>
            </div>
            <div className="cateringFeat">
              <div className="cateringFeat__icon">🕌</div>
              <div className="cateringFeat__label">Community Gatherings</div>
            </div>
            <div className="cateringFeat">
              <div className="cateringFeat__icon">🚚</div>
              <div className="cateringFeat__label">Delivery Setup</div>
            </div>
            <div className="cateringFeat">
              <div className="cateringFeat__icon">👨‍🍳</div>
              <div className="cateringFeat__label">Private Chef Available</div>
            </div>
          </div>

          <button type="button" className="btn btn--gold" onClick={() => scrollToId('order')}>
            Request Catering Quote
          </button>
        </div>

        <div className="catering__media">
          <div className="cateringFrame">
            <img className="cateringFrame__img" src={plate1Img} alt="Catering platter" />
            <div className="cateringCallout">📞 Call to Book: +256759417831</div>
          </div>
        </div>
      </div>
    </section>
  )
}

