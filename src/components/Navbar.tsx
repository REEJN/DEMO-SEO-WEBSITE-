import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { label: 'Styles & Design', href: '#styles' },
  { label: 'Event Types', href: '#events' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Our History', href: '#history' },
  { label: 'Journal', href: '#journal' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#top" className="brand-mark" aria-label="Divine Occasion Home">
            <span className="brand-monogram" aria-hidden="true">
              DO
            </span>
            <span className="brand-name">Divine Occasion</span>
          </a>

          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a
              href="#inquire"
              id="nav-book-consultation"
              className={`btn header-cta ${scrolled ? 'btn-primary' : 'btn-outline-light'}`}
            >
              Book Consultation
            </a>
            <button
              type="button"
              id="mobile-menu-toggle"
              className="mobile-menu-btn"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div className="header-inner">
            <a href="#top" className="brand-mark" onClick={handleNavClick}>
              <span className="brand-monogram" aria-hidden="true">
                DO
              </span>
              <span className="brand-name">Divine Occasion</span>
            </a>
            <button
              type="button"
              id="mobile-menu-close"
              className="mobile-menu-btn"
              style={{ display: 'inline-flex', color: 'var(--text-ivory)' }}
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <ul
            style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleNavClick}
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2.2rem',
                    display: 'block',
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div>
            <a
              href="#inquire"
              onClick={handleNavClick}
              className="btn btn-gold"
              style={{ width: '100%' }}
            >
              Book Private Consultation
            </a>
          </div>
        </div>
      )}
    </>
  );
}
