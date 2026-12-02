import React, { useState, useEffect } from 'react';
import {
  Phone, CheckCircle2, Star, ShieldCheck, Droplets,
  Wrench, Camera, MapPin, Lock, MessageSquare, ArrowRight, Clock, XCircle
} from 'lucide-react';
import '../styles/landing.css';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { PricingCalculator } from './PricingCalculator';
import { QuoteFormModal } from './QuoteFormModal';
import { canSubmitLead } from '../lib/leadGuard';
import { HoneypotField, TurnstileWidget } from './TurnstileWidget';
import { LandingHeader } from './LandingHeader';
import { LandingEnrichment } from './LandingEnrichment';
import { safeOpenUrl, sanitizeWhatsAppUrl } from '../lib/security';
import { captureAttribution, formatAttributionLine } from '../lib/attribution';

export const LandingPage: React.FC = () => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteInitialPlan, setQuoteInitialPlan] = useState('Salt Chem Plus ($220/mo)');

  // Quick Hero Form State
  const [heroName, setHeroName] = useState('');
  const [heroPhone, setHeroPhone] = useState('');
  const [heroCity, setHeroCity] = useState('Frisco');
  const [heroZip, setHeroZip] = useState('');
  const [heroService, setHeroService] = useState('Weekly Saltwater Care');
  const [heroSubmitted, setHeroSubmitted] = useState(false);
  const [heroHoneypot, setHeroHoneypot] = useState('');
  const [heroTurnstileToken, setHeroTurnstileToken] = useState<string | null>(null);
  const [heroGuardError, setHeroGuardError] = useState('');

  useEffect(() => {
    captureAttribution();
  }, []);

  const handleOpenQuote = (planName?: string) => {
    if (planName) setQuoteInitialPlan(planName);
    setIsQuoteModalOpen(true);
  };

  const buildHeroWhatsAppUrl = () => {
    const attrLine = formatAttributionLine(captureAttribution());
    const rawMsg =
      `Hello OBW Pools! I'd like to request a free residential pool inspection.\n\n` +
      `Name: ${heroName}\n` +
      `Phone: ${heroPhone}\n` +
      `City / ZIP: ${heroCity}, TX ${heroZip ? `(${heroZip})` : ''}\n` +
      `Service: ${heroService}` +
      attrLine;
    return sanitizeWhatsAppUrl('17542351214', rawMsg);
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroName.trim() || !heroPhone.trim()) return;
    if (!canSubmitLead({ honeypot: heroHoneypot, turnstileToken: heroTurnstileToken })) {
      setHeroGuardError('Please complete the security check before submitting.');
      return;
    }
    setHeroGuardError('');
    setHeroSubmitted(true);
  };

  return (
    <div id="top" className="obw-landing">
      <LandingHeader onOpenQuote={() => handleOpenQuote()} />

      {/* 1. HERO SECTION — Direct-Response Layout for Paid Traffic */}
      <section className="obw-hero">
        <div className="obw-container">
          <div className="obw-hero-grid">
            {/* Left Column: Value Proposition */}
            <div>
              <div className="obw-hero-rating">
                <span style={{ display: 'inline-flex', gap: 2 }} aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </span>
                <span>4.9/5 from 500+ DFW Homeowners · Licensed &amp; Insured</span>
              </div>

              <h1>
                Swim-ready water{' '}
                <span className="obw-serif-accent" style={{ fontSize: '1.08em', color: '#93c5fd' }}>
                  every Friday
                </span>
                , without lifting a net.
              </h1>

              <p className="obw-hero-lead">
                Complete weekly pool cleaning and maintenance for <strong>homeowners across Dallas–Fort Worth</strong> — crystal-clear water, gentle balanced chemistry for your family, and photo proof after every visit.
              </p>

              <div className="obw-hero-bullets">
                {[
                  'Weekly residential plans starting at $180/mo — zero contracts',
                  'Same background-checked technician every week',
                  'Timestamped photo report & water readings after every visit'
                ].map((item) => (
                  <div key={item} className="obw-hero-bullet">
                    <CheckCircle2 size={18} color="#34d399" style={{ flexShrink: 0 }} aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="obw-hero-ctas">
                <a
                  href="tel:7542351214"
                  className="obw-btn-primary"
                  style={{ padding: '14px 24px', fontSize: '0.98rem' }}
                >
                  <Phone size={17} aria-hidden="true" />
                  <span>Call (754) 235-1214</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleOpenQuote()}
                  className="obw-btn-secondary"
                  style={{
                    padding: '14px 20px',
                    fontSize: '0.95rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    color: '#ffffff',
                    borderColor: 'rgba(255, 255, 255, 0.28)'
                  }}
                >
                  <MessageSquare size={17} aria-hidden="true" />
                  <span>Check Route Availability</span>
                </button>
              </div>
            </div>

            {/* Right Column: 15-Second Estimate Card */}
            <div className="obw-lead-card">
              {!heroSubmitted ? (
                <>
                  <h2>Get Your Free Pool Quote</h2>
                  <p className="obw-lead-card-sub">
                    Takes 15 seconds · Includes a free on-site water &amp; equipment check.
                  </p>

                  <form onSubmit={handleHeroSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13, position: 'relative' }}>
                    <HoneypotField value={heroHoneypot} onChange={setHeroHoneypot} />

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.75fr', gap: 10 }}>
                      <div>
                        <label htmlFor="hero-city" className="obw-field-label">
                          City in DFW
                        </label>
                        <select
                          id="hero-city"
                          className="obw-select"
                          value={heroCity}
                          onChange={(e) => setHeroCity(e.target.value)}
                        >
                          <option value="Frisco">Frisco, TX</option>
                          <option value="Plano">Plano, TX</option>
                          <option value="McKinney">McKinney, TX</option>
                          <option value="Southlake">Southlake, TX</option>
                          <option value="Prosper">Prosper, TX</option>
                          <option value="Allen">Allen, TX</option>
                          <option value="University Park">University Park</option>
                          <option value="Dallas">North Dallas</option>
                          <option value="Other DFW Area">Other DFW Area</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="hero-zip" className="obw-field-label">
                          ZIP Code
                        </label>
                        <input
                          id="hero-zip"
                          type="text"
                          inputMode="numeric"
                          maxLength={5}
                          autoComplete="postal-code"
                          className="obw-input"
                          placeholder="75034"
                          value={heroZip}
                          onChange={(e) => setHeroZip(e.target.value.replace(/\D/g, ''))}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="hero-service" className="obw-field-label">
                        Pool Service Needed
                      </label>
                      <select
                        id="hero-service"
                        className="obw-select"
                        value={heroService}
                        onChange={(e) => setHeroService(e.target.value)}
                      >
                        <option value="Weekly Saltwater Care">Weekly Saltwater Cleaning ($220/mo)</option>
                        <option value="Weekly Chlorine Care">Weekly Chlorine Cleaning ($180/mo)</option>
                        <option value="Estate & Spa Weekly Care">Large Pool + Spa Care ($275/mo)</option>
                        <option value="Green-to-Clean Recovery">Green Pool Rescue (48–72 hrs)</option>
                        <option value="Equipment Repair">Residential Equipment Repair</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="hero-name" className="obw-field-label">
                        First &amp; Last Name
                      </label>
                      <input
                        id="hero-name"
                        type="text"
                        required
                        autoComplete="name"
                        className="obw-input"
                        placeholder="e.g. John Miller"
                        value={heroName}
                        onChange={(e) => setHeroName(e.target.value)}
                      />
                    </div>

                    <div>
                      <label htmlFor="hero-phone" className="obw-field-label">
                        Mobile Phone (for quote &amp; callback)
                      </label>
                      <input
                        id="hero-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        className="obw-input"
                        placeholder="(754) 000-0000"
                        value={heroPhone}
                        onChange={(e) => setHeroPhone(e.target.value)}
                      />
                    </div>

                    <TurnstileWidget onToken={setHeroTurnstileToken} />
                    {heroGuardError && (
                      <p style={{ fontSize: '0.8rem', color: '#b91c1c', margin: 0 }}>{heroGuardError}</p>
                    )}

                    <button
                      type="submit"
                      className="obw-btn-primary"
                      style={{ width: '100%', padding: '14px', fontSize: '0.96rem', marginTop: 2 }}
                    >
                      <span>Get My Free Estimate</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>

                    <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--obw-ink-subtle)' }}>
                      No spam · Response in under 15 minutes during business hours
                    </div>
                  </form>
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '14px 4px' }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    backgroundColor: 'var(--obw-emerald-tint)',
                    color: 'var(--obw-emerald)',
                    display: 'grid',
                    placeItems: 'center',
                    margin: '0 auto 14px'
                  }}>
                    <CheckCircle2 size={26} />
                  </div>
                  <h2 style={{ marginBottom: 6 }}>Route Check Received</h2>
                  <p style={{ fontSize: '0.88rem', color: 'var(--obw-ink-muted)', marginBottom: 18 }}>
                    Thanks, <strong>{heroName}</strong>. Our {heroCity} route coordinator will call or text{' '}
                    <strong>{heroPhone}</strong> within 15 minutes.
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <button
                      type="button"
                      className="obw-btn-primary"
                      style={{ width: '100%', backgroundColor: '#16a34a' }}
                      onClick={() => safeOpenUrl(buildHeroWhatsAppUrl(), '_blank')}
                    >
                      <MessageSquare size={16} aria-hidden="true" />
                      <span>Send Details on WhatsApp Now</span>
                    </button>
                    <button
                      type="button"
                      className="obw-btn-secondary"
                      style={{ width: '100%' }}
                      onClick={() => setHeroSubmitted(false)}
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* 6-Point Weekly Backyard Checklist Strip */}
          <div style={{
            marginTop: 32,
            backgroundColor: 'var(--obw-surface)',
            border: '1px solid var(--obw-border)',
            borderRadius: 12,
            padding: '24px'
          }}>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--obw-navy)', marginBottom: 14 }}>
              Included on Every Weekly Backyard Visit:
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 12
            }}>
              {[
                'Skim surface & empty skimmer/pump baskets',
                'Brush walls, steps & waterline tile',
                'Vacuum pool floor & spa',
                '6-point LSI test & chemical balancing',
                'Check filter PSI & salt cell operation',
                'Lock gate & send photo report to your phone'
              ].map((step) => (
                <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: 'var(--obw-ink)', fontWeight: 500 }}>
                  <CheckCircle2 size={16} color="var(--obw-emerald)" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST PROOF BAR */}
      <section className="obw-proof-bar" aria-label="Service guarantees">
        <div className="obw-container">
          <div className="obw-proof-grid">
            <div className="obw-proof-item">
              <div className="obw-proof-icon">
                <Camera size={19} aria-hidden="true" />
              </div>
              <div>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--obw-navy)' }}>Photo Door Hangers</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--obw-ink-subtle)' }}>Before &amp; after pics every visit</div>
              </div>
            </div>

            <div className="obw-proof-item">
              <div className="obw-proof-icon">
                <Droplets size={19} aria-hidden="true" />
              </div>
              <div>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--obw-navy)' }}>LSI Water Balance</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--obw-ink-subtle)' }}>Zero eye sting, zero scale</div>
              </div>
            </div>

            <div className="obw-proof-item">
              <div className="obw-proof-icon">
                <ShieldCheck size={19} aria-hidden="true" />
              </div>
              <div>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--obw-navy)' }}>30-Day Guarantee</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--obw-ink-subtle)' }}>No lock-in contracts ever</div>
              </div>
            </div>

            <div className="obw-proof-item">
              <div className="obw-proof-icon" style={{ backgroundColor: 'var(--obw-amber-tint)', color: 'var(--obw-amber)' }}>
                <Clock size={19} aria-hidden="true" />
              </div>
              <div>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--obw-navy)' }}>Same Day, Same Tech</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--obw-ink-subtle)' }}>Reliable weekly schedule</div>
              </div>
            </div>
          </div>
          {/* 6-Point Weekly Backyard Checklist Strip */}
          <div style={{
            marginTop: 32,
            backgroundColor: 'var(--obw-surface)',
            border: '1px solid var(--obw-border)',
            borderRadius: 12,
            padding: '24px'
          }}>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--obw-navy)', marginBottom: 14 }}>
              Included on Every Weekly Backyard Visit:
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 12
            }}>
              {[
                'Skim surface & empty skimmer/pump baskets',
                'Brush walls, steps & waterline tile',
                'Vacuum pool floor & spa',
                '6-point LSI test & chemical balancing',
                'Check filter PSI & salt cell operation',
                'Lock gate & send photo report to your phone'
              ].map((step) => (
                <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: 'var(--obw-ink)', fontWeight: 500 }}>
                  <CheckCircle2 size={16} color="var(--obw-emerald)" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PAIN -> SOLUTION + REAL DIGITAL DOOR HANGER PREVIEW */}
      <section className="obw-section">
        <div className="obw-container">
          <div className="obw-split-grid">
            <div>
              <div className="obw-kicker">Why DFW Homeowners Switch</div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: 16 }}>
                Tired of pool guys who{' '}
                <span className="obw-serif-accent" style={{ fontSize: '1.1em', color: 'var(--obw-accent)' }}>
                  splash &amp; dash
                </span>{' '}
                in 4 minutes?
              </h2>
              <p style={{ color: 'var(--obw-ink-muted)', fontSize: '1rem', marginBottom: 24 }}>
                Most homeowners call us after dealing with missed visits, cloudy water before a weekend party, or surprise chemical bills. Here is what changes on week one:
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 28 }}>
                {[
                  {
                    bad: 'No idea if the tech actually showed up',
                    good: 'Timestamped before & after photos sent right when we lock the gate'
                  },
                  {
                    bad: 'Guesswork dosing that ruins heaters & salt cells',
                    good: 'Full 6-point LSI lab test logged on every single stop'
                  },
                  {
                    bad: 'Locked into annual contracts with hidden chemical fees',
                    good: 'Flat monthly pricing — cancel anytime with zero penalty'
                  }
                ].map((row) => (
                  <div
                    key={row.good}
                    style={{
                      backgroundColor: 'var(--obw-surface)',
                      border: '1px solid var(--obw-border)',
                      borderRadius: 10,
                      padding: '14px 16px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: '#991b1b', marginBottom: 4 }}>
                      <XCircle size={15} aria-hidden="true" />
                      <span style={{ textDecoration: 'line-through' }}>{row.bad}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.92rem', fontWeight: 700, color: 'var(--obw-navy)' }}>
                      <CheckCircle2 size={16} color="var(--obw-emerald)" aria-hidden="true" />
                      <span>{row.good}</span>
                    </div>
                  </div>
                ))}
              </div>

              <button type="button" className="obw-btn-primary" onClick={() => handleOpenQuote()}>
                <span>Book Your Free First Inspection</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>

            {/* Realistic Digital Door Hanger Mockup */}
            <div className="obw-door-hanger" aria-label="Sample weekly digital service report">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--obw-border)', paddingBottom: 14 }}>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--obw-accent)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Digital Door Hanger · Sample Report
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--obw-navy)', marginTop: 2 }}>
                    Frisco Residence · Friday, 10:42 AM
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--obw-ink-subtle)' }}>
                    Technician: Tyler Brooks · Gate Locked ✓
                  </div>
                </div>
                <span style={{
                  backgroundColor: 'var(--obw-emerald-tint)',
                  color: 'var(--obw-emerald)',
                  border: '1px solid rgba(15, 139, 109, 0.25)',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  padding: '4px 10px',
                  borderRadius: 999
                }}>
                  SWIM-SAFE
                </span>
              </div>

              <div className="obw-door-hanger-metrics">
                <div className="obw-metric-chip">
                  <div className="obw-metric-chip-label">pH</div>
                  <div className="obw-metric-chip-val">7.4</div>
                </div>
                <div className="obw-metric-chip">
                  <div className="obw-metric-chip-label">Free Cl</div>
                  <div className="obw-metric-chip-val">3.5</div>
                </div>
                <div className="obw-metric-chip">
                  <div className="obw-metric-chip-label">Alk</div>
                  <div className="obw-metric-chip-val">95</div>
                </div>
                <div className="obw-metric-chip">
                  <div className="obw-metric-chip-label">LSI</div>
                  <div className="obw-metric-chip-val" style={{ color: 'var(--obw-emerald)' }}>+0.04</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
                <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid var(--obw-border)' }}>
                  <img
                    src="https://images.unsplash.com/photo-1572331165267-854da2b10ccc?w=500&auto=format&fit=crop&q=75"
                    alt="Clean backyard pool surface after weekly service"
                    style={{ width: '100%', height: 110, objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ padding: '6px 8px', fontSize: '0.72rem', fontWeight: 700, color: 'var(--obw-ink-muted)', backgroundColor: 'var(--obw-bg)' }}>
                    Pool Surface · 10:40 AM
                  </div>
                </div>
                <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid var(--obw-border)' }}>
                  <img
                    src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=500&auto=format&fit=crop&q=75"
                    alt="Equipment pad and filter pressure verified"
                    style={{ width: '100%', height: 110, objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ padding: '6px 8px', fontSize: '0.72rem', fontWeight: 700, color: 'var(--obw-ink-muted)', backgroundColor: 'var(--obw-bg)' }}>
                    Filter 14 PSI (Clean) · 10:42 AM
                  </div>
                </div>
              </div>

              <div style={{
                backgroundColor: 'var(--obw-bg)',
                borderRadius: 8,
                padding: '10px 12px',
                fontSize: '0.82rem',
                color: 'var(--obw-ink-muted)'
              }}>
                <strong style={{ color: 'var(--obw-navy)' }}>Tech Note:</strong> Brushed tile line, emptied skimmer &amp; pump baskets, added 14 oz muriatic acid to hold LSI in ideal range ahead of weekend heat.
              </div>
            </div>
          </div>
          {/* 6-Point Weekly Backyard Checklist Strip */}
          <div style={{
            marginTop: 32,
            backgroundColor: 'var(--obw-surface)',
            border: '1px solid var(--obw-border)',
            borderRadius: 12,
            padding: '24px'
          }}>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--obw-navy)', marginBottom: 14 }}>
              Included on Every Weekly Backyard Visit:
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 12
            }}>
              {[
                'Skim surface & empty skimmer/pump baskets',
                'Brush walls, steps & waterline tile',
                'Vacuum pool floor & spa',
                '6-point LSI test & chemical balancing',
                'Check filter PSI & salt cell operation',
                'Lock gate & send photo report to your phone'
              ].map((step) => (
                <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: 'var(--obw-ink)', fontWeight: 500 }}>
                  <CheckCircle2 size={16} color="var(--obw-emerald)" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES */}
      <section id="services" className="obw-section obw-section-warm">
        <div className="obw-container">
          <div className="obw-section-header">
            <div className="obw-kicker">What We Do</div>
            <h2>Complete Residential Pool Care</h2>
            <p>
              Built specifically for North Texas backyards, hard water, oak pollen, and 100°F summers.
            </p>
          </div>

          <div className="obw-services-grid">
            {[
              {
                title: 'Full Weekly Pool Cleaning',
                desc: 'Floor vacuuming, wall & tile brushing, surface skimming, basket emptying, and filter pressure checks on a fixed weekly day.',
                icon: Droplets
              },
              {
                title: 'Precision LSI Water Chemistry',
                desc: 'We balance pH, Free Chlorine, Alkalinity, Calcium, and CYA so water feels silky and never corrodes heaters or salt cells.',
                icon: ShieldCheck
              },
              {
                title: 'Green-to-Clean Pool Recovery',
                desc: 'Algae or post-storm rescue in 48–72 hours with heavy oxidizer shock, brushing, filter cleans, and photo verification.',
                icon: Camera
              },
              {
                title: 'Equipment Repairs & Salt Cells',
                desc: 'Variable-speed pumps, cartridge & DE filters, heaters, salt cell acid washes, and automation — quoted upfront before work begins.',
                icon: Wrench
              }
            ].map((s) => (
              <div key={s.title} className="obw-card" style={{ padding: 24 }}>
                <div>
                  <div style={{
                    width: 42,
                    height: 42,
                    borderRadius: 10,
                    backgroundColor: 'var(--obw-accent-tint)',
                    color: 'var(--obw-accent)',
                    display: 'grid',
                    placeItems: 'center',
                    marginBottom: 16
                  }}>
                    <s.icon size={20} aria-hidden="true" />
                  </div>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 800, marginBottom: 8 }}>{s.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--obw-ink-muted)', lineHeight: 1.55, marginBottom: 20 }}>
                    {s.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenQuote(s.title)}
                  className="obw-btn-secondary"
                  style={{ width: '100%' }}
                >
                  <span>Request Quote</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
          {/* 6-Point Weekly Backyard Checklist Strip */}
          <div style={{
            marginTop: 32,
            backgroundColor: 'var(--obw-surface)',
            border: '1px solid var(--obw-border)',
            borderRadius: 12,
            padding: '24px'
          }}>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--obw-navy)', marginBottom: 14 }}>
              Included on Every Weekly Backyard Visit:
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 12
            }}>
              {[
                'Skim surface & empty skimmer/pump baskets',
                'Brush walls, steps & waterline tile',
                'Vacuum pool floor & spa',
                '6-point LSI test & chemical balancing',
                'Check filter PSI & salt cell operation',
                'Lock gate & send photo report to your phone'
              ].map((step) => (
                <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: 'var(--obw-ink)', fontWeight: 500 }}>
                  <CheckCircle2 size={16} color="var(--obw-emerald)" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LandingEnrichment onOpenQuote={() => handleOpenQuote()} />

      {/* 5. BEFORE & AFTER SECTION */}
      <section id="transformations" className="obw-section">
        <div className="obw-container" style={{ maxWidth: 1020 }}>
          <div className="obw-section-header">
            <div className="obw-kicker">Real Results</div>
            <h2>From Green &amp; Cloudy to Swim-Safe</h2>
            <p>
              Drag the slider to compare real DFW pool turnarounds and water-balance recoveries.
            </p>
          </div>

          <BeforeAfterSlider />
          {/* 6-Point Weekly Backyard Checklist Strip */}
          <div style={{
            marginTop: 32,
            backgroundColor: 'var(--obw-surface)',
            border: '1px solid var(--obw-border)',
            borderRadius: 12,
            padding: '24px'
          }}>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--obw-navy)', marginBottom: 14 }}>
              Included on Every Weekly Backyard Visit:
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 12
            }}>
              {[
                'Skim surface & empty skimmer/pump baskets',
                'Brush walls, steps & waterline tile',
                'Vacuum pool floor & spa',
                '6-point LSI test & chemical balancing',
                'Check filter PSI & salt cell operation',
                'Lock gate & send photo report to your phone'
              ].map((step) => (
                <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: 'var(--obw-ink)', fontWeight: 500 }}>
                  <CheckCircle2 size={16} color="var(--obw-emerald)" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRICING & PLANS */}
      <section id="pricing" className="obw-section obw-section-white">
        <div className="obw-container">
          <div className="obw-section-header">
            <div className="obw-kicker">Transparent Pricing</div>
            <h2>Simple Monthly Plans. Zero Contracts.</h2>
            <p>
              Pick a package or use the estimator below to see the exact monthly rate for your pool size.
            </p>
          </div>

          <PricingCalculator onOpenQuoteModal={handleOpenQuote} />
          {/* 6-Point Weekly Backyard Checklist Strip */}
          <div style={{
            marginTop: 32,
            backgroundColor: 'var(--obw-surface)',
            border: '1px solid var(--obw-border)',
            borderRadius: 12,
            padding: '24px'
          }}>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--obw-navy)', marginBottom: 14 }}>
              Included on Every Weekly Backyard Visit:
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 12
            }}>
              {[
                'Skim surface & empty skimmer/pump baskets',
                'Brush walls, steps & waterline tile',
                'Vacuum pool floor & spa',
                '6-point LSI test & chemical balancing',
                'Check filter PSI & salt cell operation',
                'Lock gate & send photo report to your phone'
              ].map((step) => (
                <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: 'var(--obw-ink)', fontWeight: 500 }}>
                  <CheckCircle2 size={16} color="var(--obw-emerald)" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. SERVICE AREA */}
      <section id="coverage" className="obw-section">
        <div className="obw-container" style={{ maxWidth: 960, textAlign: 'center' }}>
          <div className="obw-kicker">DFW Service Routes</div>
          <h2 style={{ fontSize: 'clamp(1.65rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: 24 }}>
            Weekly Routes Across North Dallas &amp; DFW
          </h2>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
            {[
              'Frisco', 'Plano', 'McKinney', 'Southlake',
              'University Park', 'North Dallas', 'Prosper',
              'Allen', 'Carrollton', 'Westlake'
            ].map((city) => (
              <div
                key={city}
                style={{
                  backgroundColor: 'var(--obw-surface)',
                  border: '1px solid var(--obw-border)',
                  borderRadius: 8,
                  padding: '8px 14px',
                  fontSize: '0.86rem',
                  fontWeight: 700,
                  color: 'var(--obw-navy)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6
                }}
              >
                <MapPin size={14} color="var(--obw-accent)" aria-hidden="true" />
                <span>{city}, TX</span>
              </div>
            ))}
          </div>

          <p style={{ fontSize: '0.92rem', color: 'var(--obw-ink-muted)', margin: 0 }}>
            Not sure if your street is on our route? Call{' '}
            <a href="tel:7542351214" style={{ color: 'var(--obw-accent)', fontWeight: 700, textDecoration: 'none' }}>
              (754) 235-1214
            </a>{' '}
            or email{' '}
            <a href="mailto:contact@obwpools.com" style={{ color: 'var(--obw-accent)', fontWeight: 700, textDecoration: 'none' }}>
              contact@obwpools.com
            </a>.
          </p>
          {/* 6-Point Weekly Backyard Checklist Strip */}
          <div style={{
            marginTop: 32,
            backgroundColor: 'var(--obw-surface)',
            border: '1px solid var(--obw-border)',
            borderRadius: 12,
            padding: '24px'
          }}>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--obw-navy)', marginBottom: 14 }}>
              Included on Every Weekly Backyard Visit:
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 12
            }}>
              {[
                'Skim surface & empty skimmer/pump baskets',
                'Brush walls, steps & waterline tile',
                'Vacuum pool floor & spa',
                '6-point LSI test & chemical balancing',
                'Check filter PSI & salt cell operation',
                'Lock gate & send photo report to your phone'
              ].map((step) => (
                <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: 'var(--obw-ink)', fontWeight: 500 }}>
                  <CheckCircle2 size={16} color="var(--obw-emerald)" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA BANNER */}
      <section style={{ backgroundColor: 'var(--obw-navy)', color: '#ffffff', padding: '68px 20px', textAlign: 'center' }}>
        <div className="obw-container" style={{ maxWidth: 680 }}>
          <h2 style={{ color: '#ffffff', fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)', fontWeight: 800, marginBottom: 12 }}>
            Ready for the cleanest pool on your street?
          </h2>
          <p style={{ fontSize: '1rem', color: '#cbd5e1', marginBottom: 28, lineHeight: 1.6 }}>
            Lock in your weekly route spot today. Your first on-site inspection and water lab test are completely free.
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:7542351214" className="obw-btn-primary" style={{ padding: '14px 26px', fontSize: '0.98rem' }}>
              <Phone size={17} aria-hidden="true" />
              <span>Call (754) 235-1214</span>
            </a>

            <button
              type="button"
              onClick={() => handleOpenQuote()}
              className="obw-btn-secondary"
              style={{
                padding: '14px 24px',
                fontSize: '0.95rem',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                borderColor: 'rgba(255, 255, 255, 0.28)'
              }}
            >
              Get Free Quote Online
            </button>
          </div>
          {/* 6-Point Weekly Backyard Checklist Strip */}
          <div style={{
            marginTop: 32,
            backgroundColor: 'var(--obw-surface)',
            border: '1px solid var(--obw-border)',
            borderRadius: 12,
            padding: '24px'
          }}>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--obw-navy)', marginBottom: 14 }}>
              Included on Every Weekly Backyard Visit:
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 12
            }}>
              {[
                'Skim surface & empty skimmer/pump baskets',
                'Brush walls, steps & waterline tile',
                'Vacuum pool floor & spa',
                '6-point LSI test & chemical balancing',
                'Check filter PSI & salt cell operation',
                'Lock gate & send photo report to your phone'
              ].map((step) => (
                <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: 'var(--obw-ink)', fontWeight: 500 }}>
                  <CheckCircle2 size={16} color="var(--obw-emerald)" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer style={{
        backgroundColor: '#071322',
        color: '#94a3b8',
        fontSize: '0.82rem',
        padding: '36px 20px 28px',
        borderTop: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div className="obw-container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 20
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src="/logo.png" alt="OBW Pools" style={{ height: 32 }} />
            <div>
              <div style={{ color: '#ffffff', fontWeight: 800 }}>OBW POOLS LLC</div>
              <div style={{ fontSize: '0.75rem' }}>Licensed &amp; Insured · DFW Weekly Routes · Mon–Sat 7am–6pm</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            <a href="tel:7542351214" style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: 600 }}>
              (754) 235-1214
            </a>
            <a href="mailto:contact@obwpools.com" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              contact@obwpools.com
            </a>
            <a href="mailto:service@obwpools.com" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              service@obwpools.com
            </a>
          </div>

          <a
            href="/portal"
            style={{
              color: '#64748b',
              fontSize: '0.75rem',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5
            }}
          >
            <Lock size={11} aria-hidden="true" />
            <span>Staff Portal</span>
          </a>
        </div>

        <div className="obw-container" style={{
          marginTop: 20,
          paddingTop: 16,
          borderTop: '1px solid rgba(255,255,255,0.06)',
          textAlign: 'center',
          fontSize: '0.74rem',
          color: '#64748b'
        }}>
          © {new Date().getFullYear()} OBW Pools LLC. All rights reserved. Dallas–Fort Worth Metroplex.
        </div>
      </footer>

      {/* Mobile Sticky Bottom Conversion Bar (100% English) */}
      <div className="obw-mobile-sticky">
        <a
          href="tel:7542351214"
          className="obw-btn-secondary"
          style={{ flex: 1, minHeight: 46 }}
        >
          <Phone size={16} color="var(--obw-accent)" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <button
          type="button"
          className="obw-btn-primary"
          style={{ flex: 1.6, minHeight: 46 }}
          onClick={() => handleOpenQuote()}
        >
          <span>Get Free Quote</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>

      {/* Quote Request Modal */}
      <QuoteFormModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialPlan={quoteInitialPlan}
      />
    </div>
  );
};
