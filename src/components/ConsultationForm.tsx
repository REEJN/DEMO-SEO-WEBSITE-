import { CheckCircle2, RotateCcw } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { EVENT_CATEGORIES, PLANNING_TIERS, STYLE_COLLECTIONS } from '../data/atelierData';

interface ConsultationFormProps {
  selectedStyle: string;
  selectedEvent: string;
  selectedTier: string;
  onChangeStyle: (val: string) => void;
  onChangeEvent: (val: string) => void;
  onChangeTier: (val: string) => void;
}

interface InquiryRecord {
  referenceId: string;
  name: string;
  email: string;
  eventType: string;
  styleDirection: string;
  planningTier: string;
  targetDate: string;
  guestCount: string;
  location: string;
  budget: string;
  notes: string;
}

export function ConsultationForm({
  selectedStyle,
  selectedEvent,
  selectedTier,
  onChangeStyle,
  onChangeEvent,
  onChangeTier,
}: ConsultationFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [guestCount, setGuestCount] = useState('80 – 150 Guests');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('$75,000 – $150,000');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const [submittedDossier, setSubmittedDossier] = useState<InquiryRecord | null>(() => {
    try {
      const saved = localStorage.getItem('do_latest_inquiry');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address so our studio can respond.');
      return;
    }
    setError('');
    const record: InquiryRecord = {
      referenceId: `DO-${Math.floor(100000 + Math.random() * 900000)}`,
      name: name.trim(),
      email: email.trim(),
      eventType: selectedEvent,
      styleDirection: selectedStyle,
      planningTier: selectedTier,
      targetDate: targetDate || 'Flexible / Season 2027',
      guestCount,
      location: location.trim() || 'Destination / Undecided',
      budget,
      notes: notes.trim(),
    };
    setSubmittedDossier(record);
    try {
      localStorage.setItem('do_latest_inquiry', JSON.stringify(record));
    } catch {
      // ignore storage errors
    }
  };

  const handleReset = () => {
    setSubmittedDossier(null);
    setName('');
    setEmail('');
    setTargetDate('');
    setLocation('');
    setNotes('');
    setError('');
    try {
      localStorage.removeItem('do_latest_inquiry');
    } catch {
      // ignore
    }
  };

  return (
    <section id="inquire" className="section section-linen">
      <div className="container">
        <div className="inquire-grid">
          <div>
            <span className="eyebrow">07 · Begin Your Commission</span>
            <h2 className="serif-title section-heading">
              Reserve Your <em>Private Consultation</em>
            </h2>
            <p className="section-lead" style={{ marginTop: '1rem' }}>
              Share your vision, preferred aesthetic lookbook, and celebration horizon. Our senior
              producers review every inquiry personally and respond within 48 studio hours.
            </p>

            <div className="inquire-info-cards">
              <div className="inquire-info-box">
                <div className="inquire-info-label">Atelier Concierge</div>
                <div>atelier@divineoccasion.studio · +1 (212) 555-0194</div>
              </div>
              <div className="inquire-info-box">
                <div className="inquire-info-label">Studio Desks</div>
                <div>Manila · New York · Lake Como (Seasonal)</div>
              </div>
              <div className="inquire-info-box">
                <div className="inquire-info-label">2027 – 2028 Availability</div>
                <div>Accepting 5 remaining full-production commissions for Autumn/Winter 2027</div>
              </div>
            </div>
          </div>

          <div className="inquiry-form-card">
            {submittedDossier ? (
              <div className="dossier-confirmation">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-sage)' }}>
                  <CheckCircle2 size={24} />
                  <span style={{ fontSize: '0.76rem', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600 }}>
                    Atelier Dossier Received · {submittedDossier.referenceId}
                  </span>
                </div>

                <h3 className="serif-title" style={{ fontSize: '2.1rem' }}>
                  Thank You, <em>{submittedDossier.name}</em>
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Your consultation brief has been logged for our Creative Director. A tailored
                  discovery call invitation will arrive at <strong>{submittedDossier.email}</strong>.
                </p>

                <div className="dossier-summary-grid">
                  <div>
                    <div className="inquire-info-label">Occasion</div>
                    <div style={{ fontSize: '0.9rem' }}>{submittedDossier.eventType}</div>
                  </div>
                  <div>
                    <div className="inquire-info-label">Selected Lookbook</div>
                    <div style={{ fontSize: '0.9rem' }}>{submittedDossier.styleDirection}</div>
                  </div>
                  <div>
                    <div className="inquire-info-label">Partnership Tier</div>
                    <div style={{ fontSize: '0.9rem' }}>{submittedDossier.planningTier}</div>
                  </div>
                  <div>
                    <div className="inquire-info-label">Horizon &amp; Guests</div>
                    <div style={{ fontSize: '0.9rem' }}>
                      {submittedDossier.targetDate} · {submittedDossier.guestCount}
                    </div>
                  </div>
                  <div>
                    <div className="inquire-info-label">Preferred Location</div>
                    <div style={{ fontSize: '0.9rem' }}>{submittedDossier.location}</div>
                  </div>
                  <div>
                    <div className="inquire-info-label">Estimated Investment</div>
                    <div style={{ fontSize: '0.9rem' }}>{submittedDossier.budget}</div>
                  </div>
                </div>

                <div>
                  <button type="button" id="reset-inquiry-btn" className="btn btn-outline" onClick={handleReset}>
                    <RotateCcw size={14} /> Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="inq-name">Full Name *</label>
                    <input
                      id="inq-name"
                      type="text"
                      placeholder="Camille Laurent"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="inq-email">Email Address *</label>
                    <input
                      id="inq-email"
                      type="email"
                      placeholder="camille@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="inq-event">Type of Gathering</label>
                    <select
                      id="inq-event"
                      value={selectedEvent}
                      onChange={(e) => onChangeEvent(e.target.value)}
                    >
                      {EVENT_CATEGORIES.map((ev) => (
                        <option key={ev.id} value={ev.title}>
                          {ev.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="inq-style">Preferred Style Lookbook</label>
                    <select
                      id="inq-style"
                      value={selectedStyle}
                      onChange={(e) => onChangeStyle(e.target.value)}
                    >
                      {STYLE_COLLECTIONS.map((st) => (
                        <option key={st.id} value={st.name}>
                          {st.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="inq-tier">Planning Scope</label>
                    <select
                      id="inq-tier"
                      value={selectedTier}
                      onChange={(e) => onChangeTier(e.target.value)}
                    >
                      {PLANNING_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.name}>
                          {tier.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="inq-date">Target Date or Season</label>
                    <input
                      id="inq-date"
                      type="text"
                      placeholder="October 2027"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="inq-guests">Estimated Guest Count</label>
                    <select
                      id="inq-guests"
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                    >
                      <option value="Under 40 Guests (Intimate)">Under 40 Guests (Intimate)</option>
                      <option value="40 – 80 Guests">40 – 80 Guests</option>
                      <option value="80 – 150 Guests">80 – 150 Guests</option>
                      <option value="150 – 250 Guests">150 – 250 Guests</option>
                      <option value="250+ Guests (Grand Scale)">250+ Guests (Grand Scale)</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="inq-budget">Estimated Total Budget</label>
                    <select
                      id="inq-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                    >
                      <option value="$35,000 – $75,000">$35,000 – $75,000</option>
                      <option value="$75,000 – $150,000">$75,000 – $150,000</option>
                      <option value="$150,000 – $300,000">$150,000 – $300,000</option>
                      <option value="$300,000+ Bespoke Production">$300,000+ Bespoke Production</option>
                    </select>
                  </div>

                  <div className="form-field full">
                    <label htmlFor="inq-location">Desired Venue or Destination</label>
                    <input
                      id="inq-location"
                      type="text"
                      placeholder="Lake Como, Napa Valley, Manila, or Private Estate"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>

                  <div className="form-field full">
                    <label htmlFor="inq-notes">Your Vision &amp; Atmospheric Notes</label>
                    <textarea
                      id="inq-notes"
                      rows={4}
                      placeholder="Tell us about the feeling you want guests to carry home, architectural venues you love, or special cultural traditions..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>
                </div>

                {error && (
                  <p className="form-error" style={{ marginTop: '1rem' }}>
                    {error}
                  </p>
                )}

                <div style={{ marginTop: '1.5rem' }}>
                  <button type="submit" id="submit-inquiry-btn" className="btn btn-primary" style={{ width: '100%' }}>
                    Request Private Consultation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
