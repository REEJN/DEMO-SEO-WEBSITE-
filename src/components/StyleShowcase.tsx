import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { STYLE_COLLECTIONS, type StyleCollection } from '../data/atelierData';

interface StyleShowcaseProps {
  onSelectStyleForInquiry: (styleName: string) => void;
}

export function StyleShowcase({ onSelectStyleForInquiry }: StyleShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(STYLE_COLLECTIONS[0].id);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const activeStyle: StyleCollection =
    STYLE_COLLECTIONS.find((s) => s.id === activeId) ?? STYLE_COLLECTIONS[0];

  const handleCopySwatch = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <section id="styles" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">01 · Style &amp; Spatial Design</span>
            <h2 className="serif-title section-heading">
              Curated Aesthetic <em>Lookbooks</em>
            </h2>
          </div>
          <p className="section-lead">
            Every celebration begins with an architectural mood. Explore our four signature design
            directions—complete with material palettes, lighting notes, and floral studies.
          </p>
        </div>

        <div className="style-tabs" role="tablist" aria-label="Event Design Styles">
          {STYLE_COLLECTIONS.map((style) => (
            <button
              key={style.id}
              id={`style-tab-${style.id}`}
              type="button"
              role="tab"
              aria-selected={style.id === activeId}
              className={`style-tab-btn ${style.id === activeId ? 'active' : ''}`}
              onClick={() => setActiveId(style.id)}
            >
              <span className="style-tab-num">{style.number}</span>
              <span className="style-tab-name">{style.name}</span>
            </button>
          ))}
        </div>

        <div className="style-stage" role="tabpanel" aria-labelledby={`style-tab-${activeStyle.id}`}>
          <div className="style-image-frame">
            <img src={activeStyle.image} alt={`${activeStyle.name} — ${activeStyle.tagline}`} />
            <span className="style-image-caption">{activeStyle.locationNote}</span>
          </div>

          <div className="style-details">
            <div>
              <p className="style-tagline">{activeStyle.tagline}</p>
              <h3>{activeStyle.name}</h3>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
              {activeStyle.description}
            </p>

            <div>
              <div
                style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '0.65rem',
                }}
              >
                Material &amp; Color Palette (click swatch to copy hex)
              </div>
              <div className="palette-row">
                {activeStyle.palette.map((swatch) => (
                  <button
                    key={swatch.hex}
                    type="button"
                    className="swatch-chip"
                    onClick={() => handleCopySwatch(swatch.hex)}
                    title={`Copy ${swatch.hex}`}
                    style={{ cursor: 'pointer' }}
                  >
                    <span
                      className="swatch-dot"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <span>
                      {copiedHex === swatch.hex ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Check size={12} /> Copied {swatch.hex}
                        </span>
                      ) : (
                        swatch.name
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <dl className="style-elements-grid">
              <div className="style-element-item">
                <dt>Lighting Direction</dt>
                <dd>{activeStyle.elements.lighting}</dd>
              </div>
              <div className="style-element-item">
                <dt>Botanical &amp; Floral</dt>
                <dd>{activeStyle.elements.florals}</dd>
              </div>
              <div className="style-element-item">
                <dt>Tablescape Craft</dt>
                <dd>{activeStyle.elements.tablescape}</dd>
              </div>
              <div className="style-element-item">
                <dt>Ideal Venues</dt>
                <dd>{activeStyle.idealFor}</dd>
              </div>
            </dl>

            <div style={{ paddingTop: '0.5rem' }}>
              <button
                type="button"
                id={`request-style-${activeStyle.id}`}
                className="btn btn-primary"
                onClick={() => onSelectStyleForInquiry(activeStyle.name)}
              >
                Request This Aesthetic <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
