import { ArrowRight, Check } from 'lucide-react';
import { EVENT_CATEGORIES, PLANNING_TIERS } from '../data/atelierData';

interface EventTypesProps {
  onSelectEventForInquiry: (eventTitle: string, tierName?: string) => void;
}

export function EventTypes({ onSelectEventForInquiry }: EventTypesProps) {
  return (
    <section id="events" className="section section-linen">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">02 · Types of Gatherings</span>
            <h2 className="serif-title section-heading">
              Occasions We <em>Orchestrate</em>
            </h2>
          </div>
          <p className="section-lead">
            Whether composing a three-day destination wedding or an executive gala inside a glass
            conservatory, our methodology adapts seamlessly to scale and setting.
          </p>
        </div>

        <div className="events-grid">
          {EVENT_CATEGORIES.map((category) => (
            <article key={category.id} className="event-card">
              <div className="event-card-media">
                <img src={category.image} alt={category.title} />
              </div>
              <div className="event-card-body">
                <div>
                  <span className="event-card-meta">
                    {category.code} · {category.guestRange}
                  </span>
                  <h3 className="event-card-title">{category.title}</h3>
                  <p className="event-card-desc">{category.description}</p>
                </div>

                <ul className="event-deliverables">
                  {category.deliverables.map((item) => (
                    <li key={item}>
                      <Check size={14} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="event-card-footer">
                  <span className="event-leadtime">{category.leadTime}</span>
                  <button
                    type="button"
                    id={`inquire-event-${category.id}`}
                    className="text-link-btn"
                    onClick={() => onSelectEventForInquiry(category.title)}
                  >
                    Plan This Event <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div id="services" className="tiers-wrapper">
          <div className="tiers-header">
            <div>
              <span className="eyebrow">Atelier Scopes &amp; Retainers</span>
              <h3 className="serif-title" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', marginTop: '0.65rem' }}>
                Partnership <em>Tiers</em>
              </h3>
            </div>
            <p className="section-lead">
              Transparent scopes tailored to where you are in your planning journey.
            </p>
          </div>

          <div className="tiers-grid">
            {PLANNING_TIERS.map((tier) => (
              <div key={tier.id} className={`tier-card ${tier.featured ? 'featured' : ''}`}>
                <div>
                  <span className="tier-badge">{tier.badge}</span>
                  <h4 className="tier-name">{tier.name}</h4>
                  <p className="tier-investment">{tier.investment}</p>
                  <p
                    style={{
                      fontSize: '0.92rem',
                      marginBottom: '1.25rem',
                      color: tier.featured ? 'var(--text-ivory-muted)' : 'var(--text-secondary)',
                    }}
                  >
                    {tier.summary}
                  </p>
                  <ul className="tier-list">
                    {tier.includes.map((point) => (
                      <li key={point}>
                        <Check size={15} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  id={`select-tier-${tier.id}`}
                  className={`btn ${tier.featured ? 'btn-gold' : 'btn-outline'}`}
                  style={{ width: '100%' }}
                  onClick={() => onSelectEventForInquiry('Bespoke Weddings & Weekends', tier.name)}
                >
                  Select {tier.badge}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
