import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, TESTIMONIALS } from '../data/atelierData';

export function TestimonialsAndFaq() {
  const [openFaq, setOpenFaq] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">06 · Client Reflections</span>
            <h2 className="serif-title section-heading">
              Words From Our <em>Hosts</em>
            </h2>
          </div>
          <p className="section-lead">
            Discretion and warmth sit at the core of our client relationships. Here is what hosts
            share after the final toast.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <blockquote key={item.id} className="testimonial-card">
              <p className="testimonial-quote">{item.quote}</p>
              <footer>
                <div className="testimonial-author">{item.author}</div>
                <div className="testimonial-event">{item.event}</div>
              </footer>
            </blockquote>
          ))}
        </div>

        <div id="faq" className="faq-split">
          <div>
            <span className="eyebrow">Practical Details</span>
            <h3 className="serif-title" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.6rem)', marginTop: '0.75rem' }}>
              Frequently Asked <em>Questions</em>
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.9rem', fontSize: '0.95rem' }}>
              Every gathering carries bespoke logistics. Below are answers to the questions hosts
              ask most before our first atelier call.
            </p>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id} className="faq-item">
                  <button
                    type="button"
                    id={`faq-btn-${faq.id}`}
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <Minus size={18} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
                    ) : (
                      <Plus size={18} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                    )}
                  </button>
                  {isOpen && <p className="faq-answer">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
