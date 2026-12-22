import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="hero-backdrop">
        <img
          src="/images/hero-garden-reception.jpg"
          alt="Sunlit stone courtyard wedding reception styled by Divine Occasion with white garden roses, olive branches, and glowing taper candles"
        />
      </div>
      <div className="hero-scrim" />

      <div className="container hero-content">
        <div className="hero-grid">
          <div>
            <span className="eyebrow" style={{ color: 'var(--text-ivory-muted)' }}>
              Event Architecture &amp; Spatial Design Studio
            </span>
            <h1 className="serif-title hero-title">
              The Art of <em>Unforgettable</em> Gatherings
            </h1>
            <p className="hero-subtitle">
              Divine Occasion is a full-service event coordination atelier crafting timeless
              weddings, black-tie galas, cultural ceremonies, and intimate soirées shaped by
              architectural restraint and warm hospitality.
            </p>
            <div className="hero-cta-row">
              <a href="#styles" id="hero-explore-styles" className="btn btn-gold">
                Explore Style Lookbooks <ArrowRight size={15} />
              </a>
              <a href="#inquire" id="hero-book-consultation" className="btn btn-outline-light">
                Request Consultation
              </a>
            </div>
          </div>

          <aside className="hero-aside" aria-label="Studio Credentials">
            <div className="hero-aside-stat">
              <span className="hero-aside-num">320+</span>
              <span className="hero-aside-label">Curated Celebrations</span>
            </div>
            <div className="hero-aside-stat">
              <span className="hero-aside-num">12 Yrs</span>
              <span className="hero-aside-label">Atelier Heritage (Est. 2014)</span>
            </div>
            <div className="hero-aside-stat">
              <span className="hero-aside-num">18 / Yr</span>
              <span className="hero-aside-label">Bespoke Commissions</span>
            </div>
          </aside>
        </div>
      </div>

      <div className="hero-footer-strip">
        <div className="container hero-footer-strip-inner">
          <span>Manila · Lake Como · Napa Valley · Kyoto</span>
          <span>Now Booking 2027 &amp; 2028 Celebrations</span>
        </div>
      </div>
    </section>
  );
}
