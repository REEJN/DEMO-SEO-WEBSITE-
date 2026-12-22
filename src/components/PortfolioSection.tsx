import { ArrowUpRight, Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/atelierData';

const CATEGORIES = ['All', 'Weddings', 'Galas & Brand', 'Private Soirées', 'Installations'] as const;

interface PortfolioSectionProps {
  onInquireStyle: (styleName: string) => void;
}

export function PortfolioSection({ onInquireStyle }: PortfolioSectionProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const filtered =
    filter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">03 · Selected Works</span>
            <h2 className="serif-title section-heading">
              Curated Event <em>Portfolio</em>
            </h2>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter Portfolio">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                id={`portfolio-filter-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                type="button"
                className={`filter-pill ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-grid">
          {filtered.map((project) => (
            <article
              key={project.id}
              id={`portfolio-card-${project.id}`}
              className="portfolio-card"
              onClick={() => setActiveProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View case study for ${project.title}`}
            >
              <div className="portfolio-thumb">
                <img src={project.image} alt={`${project.title} in ${project.location}`} />
                <span className="portfolio-overlay-tag">{project.category}</span>
              </div>

              <div className="portfolio-meta">
                <span>{project.location}</span>
                <span>{project.guests}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                <h3 className="portfolio-title">{project.title}</h3>
                <ArrowUpRight size={18} style={{ flexShrink: 0, marginTop: '0.35rem', color: 'var(--accent-gold)' }} />
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{project.summary}</p>
            </article>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setActiveProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              id="close-portfolio-modal"
              className="modal-close-btn"
              aria-label="Close case study"
              onClick={() => setActiveProject(null)}
            >
              <X size={18} />
            </button>

            <img
              src={activeProject.image}
              alt={activeProject.title}
              className="modal-hero-img"
            />

            <div className="modal-body">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span className="eyebrow">{activeProject.category}</span>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {activeProject.location} · {activeProject.year} · {activeProject.guests}
                </span>
              </div>

              <h3 className="serif-title" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)', marginBottom: '1rem' }}>
                {activeProject.title}
              </h3>

              <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                {activeProject.summary}
              </p>

              <div
                style={{
                  padding: '1.25rem 1.5rem',
                  backgroundColor: 'var(--bg-linen)',
                  border: '1px solid var(--border-hairline)',
                  marginBottom: '1.5rem',
                }}
              >
                <div
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-gold)',
                    marginBottom: '0.4rem',
                  }}
                >
                  Production &amp; Spatial Brief
                </div>
                <p style={{ fontSize: '0.94rem', color: 'var(--text-primary)' }}>{activeProject.challenge}</p>
              </div>

              <div style={{ marginBottom: '1.75rem' }}>
                <div
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    marginBottom: '0.75rem',
                  }}
                >
                  Key Atelier Details
                </div>
                <ul className="tier-list">
                  {activeProject.designNotes.map((note) => (
                    <li key={note}>
                      <Check size={15} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-hairline)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-muted)', marginRight: '0.5rem' }}>
                    Palette
                  </span>
                  {activeProject.palette.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      className="swatch-dot"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    const style = activeProject.styleName;
                    setActiveProject(null);
                    onInquireStyle(style);
                  }}
                >
                  Inquire About {activeProject.styleName}
                </button>
              </div>

              <p
                style={{
                  marginTop: '1.5rem',
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1.22rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {activeProject.clientQuote}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
