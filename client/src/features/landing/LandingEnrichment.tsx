import React, { useState } from 'react';
import {
  ShieldCheck, Star, ChevronDown, ThermometerSun, Snowflake, ArrowRight
} from 'lucide-react';

const REVIEWS = [
  {
    name: 'Amanda R.',
    city: 'Frisco, TX',
    quote: 'The weekly photo report is the reason we stayed. I know the water was tested, not just skimmed, and the LSI notes actually make sense.'
  },
  {
    name: 'Marcus T.',
    city: 'Southlake, TX',
    quote: 'Our salt system kept scaling with the last company. OBW tracks the cell and calcium together — water stays clear and the heater stopped throwing error codes.'
  },
  {
    name: 'Priya S.',
    city: 'Plano, TX',
    quote: 'They recovered a green pool in a few days after we got back from vacation. No surprise extras, just a plan, photos, and a swim-safe notice.'
  },
  {
    name: 'Daniel K.',
    city: 'McKinney, TX',
    quote: 'Same technician every week, same day. When a freeze warning hit, they told us to run the pump overnight before we even thought to ask.'
  }
];

const FAQS = [
  {
    q: 'What is included in weekly pool cleaning?',
    a: 'Every visit covers skimming, brushing walls and tile, vacuuming the floor, emptying skimmer and pump baskets, testing pH, chlorine, alkalinity and calcium, then dosing to LSI targets. You get a timestamped photo summary when the tech leaves.'
  },
  {
    q: 'Do you require a long-term contract?',
    a: 'No lock-in contracts. Stay because the water stays balanced. If the first 30 days are not a fit, we make it right or you can cancel without a penalty.'
  },
  {
    q: 'How do you handle North Texas hard water and 100°F summers?',
    a: 'Dallas–Fort Worth water is high in minerals and UV burns chlorine fast. We raise free chlorine and stabilizer (CYA) for heatwaves, watch calcium so salt cells and heaters do not scale, and alert you before overnight freezes.'
  },
  {
    q: 'Can you recover a green or storm-hit pool?',
    a: 'Yes. Green-to-clean typically takes 48–72 hours with oxidizer, brushing, filter work and follow-up chemistry. We photograph the start and finish so you can see the turnaround.'
  },
  {
    q: 'Which cities do you service?',
    a: 'Weekly routes run through Frisco, Plano, McKinney, Allen, Prosper, Southlake, Westlake, University Park, North Dallas and Carrollton. Call (754) 235-1214 if your street is not listed.'
  }
];

export const LandingEnrichment: React.FC<{ onOpenQuote: () => void }> = ({ onOpenQuote }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Texas Weather Protocol Strip */}
      <section style={{
        backgroundColor: '#fffbeb',
        borderTop: '1px solid #fde68a',
        borderBottom: '1px solid #fde68a',
        padding: '26px 0'
      }}>
        <div className="obw-container" style={{ maxWidth: 1020 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 24,
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <ThermometerSun size={26} color="#d97706" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <div>
                <div style={{ fontWeight: 800, color: '#78350f', fontSize: '0.96rem' }}>
                  100°F Texas Heatwave Protocol
                </div>
                <div style={{ fontSize: '0.86rem', color: '#92400e', marginTop: 2 }}>
                  Above 98°F we proactively adjust free chlorine and CYA stabilizer so UV never bleaches your sanitizer mid-week.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <Snowflake size={26} color="var(--obw-accent)" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <div>
                <div style={{ fontWeight: 800, color: 'var(--obw-navy)', fontSize: '0.96rem' }}>
                  DFW Freeze Watch Protection
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--obw-ink-muted)', marginTop: 2 }}>
                  When overnight lows dip near 32°F, we verify freeze-guard settings and notify you before pipes or heaters are at risk.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="obw-section obw-section-white">
        <div className="obw-container">
          <div className="obw-section-header">
            <div className="obw-kicker">Neighbors Across DFW</div>
            <h2>Trusted by 500+ Local Homeowners</h2>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: 8 }}>
              <span style={{ display: 'inline-flex', gap: 2 }} aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} color="#d97706" fill="#d97706" />
                ))}
              </span>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--obw-navy)' }}>
                4.9 average rating across Frisco, Plano &amp; Southlake
              </span>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
            gap: 20
          }}>
            {REVIEWS.map((review) => (
              <blockquote
                key={review.name}
                style={{
                  margin: 0,
                  backgroundColor: 'var(--obw-bg)',
                  border: '1px solid var(--obw-border)',
                  borderRadius: 12,
                  padding: 22,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 16
                }}
              >
                <div>
                  <div style={{ display: 'flex', gap: 3, marginBottom: 12 }} aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={13} color="#d97706" fill="#d97706" />
                    ))}
                  </div>
                  <p style={{ fontSize: '0.92rem', color: 'var(--obw-ink)', lineHeight: 1.6, margin: 0 }}>
                    “{review.quote}”
                  </p>
                </div>
                <footer style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--obw-navy)' }}>
                  {review.name}{' '}
                  <span style={{ fontWeight: 500, color: 'var(--obw-ink-subtle)' }}>· {review.city}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 30-Day Risk-Free Guarantee */}
      <section style={{
        backgroundColor: 'var(--obw-navy)',
        color: '#ffffff',
        padding: '48px 20px',
        textAlign: 'center'
      }}>
        <div className="obw-container" style={{ maxWidth: 660 }}>
          <ShieldCheck size={34} color="#34d399" style={{ marginBottom: 12 }} aria-hidden="true" />
          <h2 style={{ color: '#ffffff', fontSize: 'clamp(1.5rem, 2.8vw, 1.95rem)', fontWeight: 800, marginBottom: 10 }}>
            30-Day Make-It-Right Guarantee
          </h2>
          <p style={{ fontSize: '0.96rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: 22 }}>
            Try us on your weekly route for a full month. If the water clarity, photo reports, or communication fall short of your expectations, we fix it or you cancel with zero fees.
          </p>
          <button
            type="button"
            className="obw-btn-primary"
            onClick={onOpenQuote}
            style={{ padding: '13px 24px', fontSize: '0.95rem' }}
          >
            <span>Start With a Free Inspection</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="obw-section obw-section-warm">
        <div className="obw-container" style={{ maxWidth: 800 }}>
          <div className="obw-section-header" style={{ marginBottom: 32 }}>
            <div className="obw-kicker">Common Questions</div>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={item.q}
                  style={{
                    border: '1px solid var(--obw-border)',
                    borderRadius: 10,
                    backgroundColor: 'var(--obw-surface)',
                    overflow: 'hidden'
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    aria-expanded={open}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '17px 20px',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 12,
                      alignItems: 'center',
                      fontWeight: 700,
                      fontSize: '0.96rem',
                      color: 'var(--obw-navy)'
                    }}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      color="var(--obw-accent)"
                      aria-hidden="true"
                      style={{
                        flexShrink: 0,
                        transform: open ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease'
                      }}
                    />
                  </button>
                  {open && (
                    <p style={{
                      margin: 0,
                      padding: '0 20px 18px',
                      fontSize: '0.9rem',
                      color: 'var(--obw-ink-muted)',
                      lineHeight: 1.6
                    }}>
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
