import React, { useState } from 'react';
import { CheckCircle2, Calculator, ArrowRight, MessageSquare } from 'lucide-react';

interface PricingCalculatorProps {
  onOpenQuoteModal: (initialPlan?: string) => void;
}

export const PricingCalculator: React.FC<PricingCalculatorProps> = ({ onOpenQuoteModal }) => {
  const [sanitizer, setSanitizer] = useState<'traditional' | 'salt'>('salt');
  const [gallons, setGallons] = useState<number>(18000);
  const [frequency, setFrequency] = useState<'weekly' | 'biweekly'>('weekly');
  const [hasSpa, setHasSpa] = useState<boolean>(true);

  const calculateEstimatedPrice = (): number => {
    let base = sanitizer === 'salt' ? 220 : 180;
    if (gallons > 15000) {
      const extraGallons = gallons - 15000;
      base += Math.round((extraGallons / 5000) * 15);
    }
    if (hasSpa) base += 25;
    if (frequency === 'biweekly') base = Math.round(base * 1.75);
    return base;
  };

  const estimatedPrice = calculateEstimatedPrice();

  const handleWhatsAppBooking = (planName: string, price: number) => {
    onOpenQuoteModal(`${planName} (Estimated $${price}/mo)`);
  };

  return (
    <div style={{ width: '100%', maxWidth: 1120, margin: '0 auto' }}>
      {/* 3 Main Tiers */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
        gap: 22,
        marginBottom: 36
      }}>
        {/* Tier 1: Standard */}
        <div className="obw-card" style={{ padding: '28px 24px', backgroundColor: 'var(--obw-bg)' }}>
          <div>
            <div className="obw-kicker" style={{ color: 'var(--obw-ink-subtle)' }}>Essential Care</div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: 8 }}>Standard Weekly</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--obw-ink-muted)', lineHeight: 1.5, marginBottom: 20 }}>
              Consistent weekly care for standard residential chlorinated pools.
            </p>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 22 }}>
              <span style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--obw-navy)' }}>$180</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--obw-ink-subtle)' }}>/ month</span>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 26px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                '1 Weekly Visit with Dedicated Tech',
                'Vacuuming, Brushing & Skimming',
                'Full Chemical Test (pH, Chlorine, TA)',
                'Basic Chlorine & pH Balancing',
                'Before & After Photo Report Every Stop'
              ].map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.86rem', color: 'var(--obw-ink)' }}>
                  <CheckCircle2 size={16} color="var(--obw-accent)" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuoteModal('Standard Weekly ($180/mo)')}
            className="obw-btn-secondary"
            style={{ width: '100%' }}
          >
            <span>Choose Standard</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>

        {/* Tier 2: Salt Chem Plus (FEATURED) */}
        <div style={{
          backgroundColor: 'var(--obw-surface)',
          borderRadius: 12,
          padding: '28px 24px',
          border: '2px solid var(--obw-accent)',
          boxShadow: '0 16px 36px rgba(2, 117, 184, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: -12,
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'var(--obw-accent)',
            color: '#ffffff',
            padding: '4px 14px',
            borderRadius: 999,
            fontSize: '0.7rem',
            fontWeight: 800,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap'
          }}>
            Most Popular in DFW
          </div>

          <div>
            <div className="obw-kicker">All-Inclusive Protection</div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: 8 }}>Salt Chem Plus</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--obw-ink-muted)', lineHeight: 1.5, marginBottom: 20 }}>
              Built for saltwater pools (SWG) and plaster finishes requiring silky, scale-free water.
            </p>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 22 }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--obw-accent)' }}>$220</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--obw-ink-subtle)' }}>/ month</span>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 26px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                'Everything in Standard Weekly',
                'All Chemicals Included (Salt, Acid, Bicarb, CYA)',
                'Weekly LSI Saturation Audit (Zero Scaling)',
                'Salt Cell Inspection & Filter Backwashing',
                'Texas Heatwave & Freeze Watch Protocols',
                'Before, After & Filter PSI Photo Report'
              ].map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.86rem', color: 'var(--obw-navy)', fontWeight: 600 }}>
                  <CheckCircle2 size={16} color="var(--obw-emerald)" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuoteModal('Salt Chem Plus ($220/mo)')}
            className="obw-btn-primary"
            style={{ width: '100%', padding: '13px' }}
          >
            <span>Select Salt Chem Plus</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Tier 3: Estate & Spa Care (100% Residential Anchor) */}
        <div className="obw-card" style={{ padding: '28px 24px', backgroundColor: 'var(--obw-bg)' }}>
          <div>
            <div className="obw-kicker" style={{ color: 'var(--obw-ink-subtle)' }}>Large Pools &amp; Spas</div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: 8 }}>Estate &amp; Spa Care</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--obw-ink-muted)', lineHeight: 1.5, marginBottom: 20 }}>
              Full-coverage care for larger backyard pools, attached spas, and water features.
            </p>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 22 }}>
              <span style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--obw-navy)' }}>$275</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--obw-ink-subtle)' }}>/ month</span>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 26px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                'Everything in Salt Chem Plus',
                'Attached Spa / Hot Tub Balancing',
                'Bi-Annual Filter Deep Clean Included',
                'Priority Same-Day Storm Cleanup',
                'Heater, Automation & Salt Cell Audit'
              ].map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.86rem', color: 'var(--obw-ink)' }}>
                  <CheckCircle2 size={16} color="var(--obw-accent)" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuoteModal('Estate & Spa Care ($275/mo)')}
            className="obw-btn-secondary"
            style={{ width: '100%' }}
          >
            <span>Choose Estate Care</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Interactive Pool Cost Estimator */}
      <div style={{
        backgroundColor: 'var(--obw-bg)',
        borderRadius: 12,
        padding: 'clamp(20px, 3vw, 28px)',
        border: '1px solid var(--obw-border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
          <div style={{
            width: 38,
            height: 38,
            borderRadius: 8,
            backgroundColor: 'var(--obw-accent-tint)',
            color: 'var(--obw-accent)',
            display: 'grid',
            placeItems: 'center',
            flexShrink: 0
          }}>
            <Calculator size={19} aria-hidden="true" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: 0 }}>
              Custom Monthly Rate Estimator
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--obw-ink-muted)', margin: 0 }}>
              Adjust your pool volume and sanitizer system for an instant monthly estimate.
            </p>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 24,
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <span className="obw-field-label">Sanitizer System</span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <button
                  type="button"
                  onClick={() => setSanitizer('salt')}
                  style={{
                    padding: '10px',
                    borderRadius: 8,
                    border: sanitizer === 'salt' ? '2px solid var(--obw-accent)' : '1px solid var(--obw-border-strong)',
                    backgroundColor: sanitizer === 'salt' ? 'var(--obw-accent-tint)' : '#ffffff',
                    color: sanitizer === 'salt' ? 'var(--obw-accent)' : 'var(--obw-ink-muted)',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    cursor: 'pointer'
                  }}
                >
                  Saltwater (SWG)
                </button>
                <button
                  type="button"
                  onClick={() => setSanitizer('traditional')}
                  style={{
                    padding: '10px',
                    borderRadius: 8,
                    border: sanitizer === 'traditional' ? '2px solid var(--obw-accent)' : '1px solid var(--obw-border-strong)',
                    backgroundColor: sanitizer === 'traditional' ? 'var(--obw-accent-tint)' : '#ffffff',
                    color: sanitizer === 'traditional' ? 'var(--obw-accent)' : 'var(--obw-ink-muted)',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    cursor: 'pointer'
                  }}
                >
                  Traditional Chlorine
                </button>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <label htmlFor="pool-volume-slider" className="obw-field-label" style={{ margin: 0 }}>
                  Estimated Pool Volume
                </label>
                <span style={{ fontSize: '0.85rem', color: 'var(--obw-accent)', fontWeight: 800 }}>
                  {gallons.toLocaleString()} gal
                </span>
              </div>
              <input
                id="pool-volume-slider"
                type="range"
                min="8000"
                max="45000"
                step="1000"
                value={gallons}
                onChange={(e) => setGallons(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--obw-accent)', cursor: 'pointer' }}
              />
            </div>

            <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.84rem', color: 'var(--obw-navy)', fontWeight: 600, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={hasSpa}
                  onChange={(e) => setHasSpa(e.target.checked)}
                  style={{ accentColor: 'var(--obw-accent)' }}
                />
                <span>Includes Spa / Hot Tub</span>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.84rem', color: 'var(--obw-navy)', fontWeight: 600, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={frequency === 'biweekly'}
                  onChange={(e) => setFrequency(e.target.checked ? 'biweekly' : 'weekly')}
                  style={{ accentColor: 'var(--obw-accent)' }}
                />
                <span>2x per week service</span>
              </label>
            </div>
          </div>

          <div style={{
            backgroundColor: 'var(--obw-surface)',
            border: '1px solid var(--obw-border-strong)',
            borderRadius: 10,
            padding: 24,
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--obw-ink-subtle)', marginBottom: 4 }}>
              Estimated Monthly Rate
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--obw-navy)', marginBottom: 4 }}>
              ${estimatedPrice}{' '}
              <span style={{ fontSize: '0.92rem', color: 'var(--obw-ink-subtle)', fontWeight: 500 }}>/mo</span>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--obw-emerald)', fontWeight: 700, marginBottom: 16 }}>
              No contracts · Cancel anytime
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="obw-btn-primary"
                style={{ flex: 1 }}
                onClick={() => onOpenQuoteModal(`Calculated Estimate: $${estimatedPrice}/mo (${gallons.toLocaleString()} gal)`)}
              >
                Lock In This Rate
              </button>

              <button
                type="button"
                className="obw-btn-secondary"
                onClick={() => handleWhatsAppBooking('Custom Plan', estimatedPrice)}
                style={{ color: '#16a34a', borderColor: '#bbf7d0', backgroundColor: '#f0fdf4' }}
              >
                <MessageSquare size={15} aria-hidden="true" />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
