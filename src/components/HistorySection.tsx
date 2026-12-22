import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { HISTORY_MILESTONES } from '../data/atelierData';

export function HistorySection() {
  const [openYear, setOpenYear] = useState<string>(HISTORY_MILESTONES[0].year);

  return (
    <section id="history" className="section section-dark">
      <div className="container">
        <div className="history-grid">
          <div className="history-portrait-wrap">
            <div className="history-portrait">
              <img
                src="/images/atelier-founder.jpg"
                alt="Elena Navarro, Founder and Creative Director of Divine Occasion, in the sunlit design atelier"
              />
            </div>
            <div className="history-quote-card">
              <blockquote>
                “We never design a room merely to be photographed; we design it so every guest feels
                held, unhurried, and completely present.”
              </blockquote>
              <cite>Elena Navarro — Founder &amp; Principal Director</cite>
            </div>
          </div>

          <div>
            <span className="eyebrow">04 · Our History &amp; Craft</span>
            <h2 className="serif-title section-heading" style={{ color: 'var(--text-ivory)' }}>
              Twelve Years of <em>Quiet Mastery</em>
            </h2>
            <p className="section-lead" style={{ marginTop: '1.15rem', maxWidth: '52ch' }}>
              What began in 2014 as an intimate floral and paper atelier has evolved into an
              international event architecture studio. Our team of spatial designers, technical
              directors, and botanical artisans treats every celebration as a living, ephemeral
              work of architecture.
            </p>

            <div className="timeline-list" role="region" aria-label="Divine Occasion Studio Timeline">
              {HISTORY_MILESTONES.map((milestone) => {
                const isOpen = openYear === milestone.year;
                return (
                  <div key={milestone.year} className="timeline-item">
                    <button
                      type="button"
                      id={`timeline-btn-${milestone.year}`}
                      className="timeline-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenYear(isOpen ? '' : milestone.year)}
                    >
                      <span className="timeline-year">{milestone.year}</span>
                      <span className="timeline-title">{milestone.title}</span>
                      {isOpen ? (
                        <Minus size={16} color="var(--accent-gold)" />
                      ) : (
                        <Plus size={16} color="var(--text-ivory-muted)" />
                      )}
                    </button>
                    {isOpen && <p className="timeline-desc">{milestone.description}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="press-strip">
          <span className="press-label">As Featured In</span>
          <div className="press-logos">
            <span>Vogue Weddings</span>
            <span>Architectural Digest</span>
            <span>Harper’s Bazaar</span>
            <span>Tatler Asia</span>
            <span>Kinfolk</span>
          </div>
        </div>
      </div>
    </section>
  );
}
