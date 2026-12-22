import { Check } from 'lucide-react';
import { useState, type FormEvent } from 'react';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-mark" style={{ marginBottom: '1.15rem' }}>
              <span className="brand-monogram" aria-hidden="true">
                DO
              </span>
              <span className="brand-name">Divine Occasion</span>
            </div>
            <p style={{ color: 'var(--text-ivory-muted)', fontSize: '0.92rem', maxWidth: '34ch' }}>
              Bespoke event architecture, spatial design, and editorial coordination for weddings,
              black-tie galas, and private gatherings worldwide.
            </p>
          </div>

          <div>
            <div className="footer-heading">Atelier</div>
            <ul className="footer-links">
              <li>
                <a href="#styles">Style Lookbooks</a>
              </li>
              <li>
                <a href="#events">Event Types</a>
              </li>
              <li>
                <a href="#services">Planning Tiers</a>
              </li>
              <li>
                <a href="#portfolio">Portfolio</a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Studio</div>
            <ul className="footer-links">
              <li>
                <a href="#history">Our History</a>
              </li>
              <li>
                <a href="#journal">The Journal</a>
              </li>
              <li>
                <a href="#faq">F.A.Q.</a>
              </li>
              <li>
                <a href="#inquire">Consultations</a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Seasonal Dispatch</div>
            <p style={{ color: 'var(--text-ivory-muted)', fontSize: '0.88rem' }}>
              Quarterly design notes, floral studies, and venue openings from our studio desk.
            </p>

            {subscribed ? (
              <div
                style={{
                  marginTop: '1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'var(--accent-gold)',
                  fontSize: '0.86rem',
                }}
              >
                <Check size={16} /> Thank you—you’re on our seasonal dispatch list.
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  id="newsletter-email-input"
                  type="email"
                  placeholder="Your email address"
                  aria-label="Email address for seasonal dispatch"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                />
                <button type="submit" id="newsletter-submit-btn" className="btn btn-gold" style={{ padding: '0.75rem 1.2rem' }}>
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {CURRENT_YEAR} Divine Occasion Atelier. All rights reserved.</span>
          <span>Crafted with architectural poise · Manila · Lake Como · New York</span>
        </div>
      </div>
    </footer>
  );
}
