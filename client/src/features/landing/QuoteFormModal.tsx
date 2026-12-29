import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, Phone, Mail, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { canSubmitLead } from '../../lib/leadGuard';
import { HoneypotField, TurnstileWidget } from './TurnstileWidget';
import { safeOpenUrl, sanitizeWhatsAppUrl } from '../../lib/security';
import { captureAttribution, formatAttributionLine } from '../../lib/attribution';

interface QuoteFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlan?: string;
}

export const QuoteFormModal: React.FC<QuoteFormModalProps> = ({
  isOpen,
  onClose,
  initialPlan = 'Salt Chem Plus ($220/mo)'
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Frisco');
  const [poolType, setPoolType] = useState('Residential Saltwater (SWG)');
  const [selectedPlan, setSelectedPlan] = useState(initialPlan);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [guardError, setGuardError] = useState('');

  useEffect(() => {
    setSelectedPlan(initialPlan);
  }, [initialPlan]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    if (!canSubmitLead({ honeypot, turnstileToken })) {
      setGuardError('Please complete the security check before submitting.');
      return;
    }
    setGuardError('');

    try {
      confetti({ particleCount: 70, spread: 65, origin: { y: 0.6 } });
    } catch {
      // ignore
    }
    setSubmitted(true);
  };

  const handleSendToWhatsApp = () => {
    if (!canSubmitLead({ honeypot, turnstileToken })) {
      setGuardError('Please complete the security check before opening WhatsApp.');
      return;
    }
    setGuardError('');
    const attrLine = formatAttributionLine(captureAttribution());
    const rawMsg =
      `Hello OBW Pools! I'd like to request a quote and schedule an inspection.\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email || 'Not provided'}\n` +
      `City (DFW): ${city}, TX\n` +
      `Pool Type: ${poolType}\n` +
      `Plan Selected: ${selectedPlan}\n` +
      `Notes: ${notes || 'Requesting initial pool inspection.'}` +
      attrLine;
    const url = sanitizeWhatsAppUrl('17542351214', rawMsg);
    safeOpenUrl(url, '_blank');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(11, 29, 51, 0.72)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: 16
      }}
    >
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: 14,
        width: '100%',
        maxWidth: 520,
        maxHeight: '92vh',
        overflowY: 'auto',
        padding: 'clamp(22px, 4vw, 30px)',
        boxShadow: '0 24px 48px rgba(11, 29, 51, 0.25)',
        position: 'relative',
        color: 'var(--obw-ink)'
      }}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quote form"
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: '#f3f1ec',
            border: 'none',
            borderRadius: '50%',
            width: 34,
            height: 34,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--obw-ink-muted)',
            cursor: 'pointer'
          }}
        >
          <X size={16} />
        </button>

        {!submitted ? (
          <div>
            <h2 id="quote-modal-title" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--obw-navy)', marginBottom: 6, paddingRight: 32 }}>
              Request Your Free Inspection &amp; Quote
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--obw-ink-muted)', marginBottom: 20 }}>
              Takes 15 seconds. Our DFW route coordinator will follow up within 15 minutes.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14, position: 'relative' }}>
              <HoneypotField value={honeypot} onChange={setHoneypot} />

              <div>
                <label htmlFor="modal-name" className="obw-field-label">Full Name *</label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  autoComplete="name"
                  className="obw-input"
                  placeholder="e.g. Robert Miller"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
                <div>
                  <label htmlFor="modal-phone" className="obw-field-label">Phone / Mobile *</label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    className="obw-input"
                    placeholder="(754) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="modal-email" className="obw-field-label">Email (Optional)</label>
                  <input
                    id="modal-email"
                    type="email"
                    autoComplete="email"
                    className="obw-input"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
                <div>
                  <label htmlFor="modal-city" className="obw-field-label">City in DFW</label>
                  <select
                    id="modal-city"
                    className="obw-select"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  >
                    <option value="Frisco">Frisco, TX</option>
                    <option value="Plano">Plano, TX</option>
                    <option value="McKinney">McKinney, TX</option>
                    <option value="Southlake">Southlake, TX</option>
                    <option value="University Park">University Park, TX</option>
                    <option value="Dallas">Dallas, TX</option>
                    <option value="Prosper">Prosper, TX</option>
                    <option value="Allen">Allen, TX</option>
                    <option value="Other Area">Other DFW Area</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="modal-pool-type" className="obw-field-label">Pool Type</label>
                  <select
                    id="modal-pool-type"
                    className="obw-select"
                    value={poolType}
                    onChange={(e) => setPoolType(e.target.value)}
                  >
                    <option value="Residential Saltwater (SWG)">Residential Saltwater (SWG)</option>
                    <option value="Residential Traditional Chlorine">Residential Traditional Chlorine</option>
                    <option value="Backyard Pool + Attached Spa">Backyard Pool + Attached Spa</option>
                    <option value="Green / Algae Recovery">Green / Algae Recovery</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="modal-plan" className="obw-field-label">Selected Plan</label>
                <input
                  id="modal-plan"
                  type="text"
                  className="obw-input"
                  style={{ color: 'var(--obw-accent)', fontWeight: 700 }}
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="modal-notes" className="obw-field-label">Notes (Optional)</label>
                <textarea
                  id="modal-notes"
                  rows={2}
                  className="obw-textarea"
                  style={{ resize: 'none' }}
                  placeholder="e.g. Gate code, preferred service day, or equipment issue..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <TurnstileWidget onToken={setTurnstileToken} />
              {guardError && (
                <p style={{ fontSize: '0.8rem', color: '#b91c1c', margin: 0 }}>{guardError}</p>
              )}

              <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                <button type="submit" className="obw-btn-primary" style={{ flex: 1, padding: '13px' }}>
                  <Send size={15} aria-hidden="true" />
                  <span>Submit Request</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendToWhatsApp}
                  className="obw-btn-secondary"
                  style={{ color: '#16a34a', borderColor: '#bbf7d0', backgroundColor: '#f0fdf4' }}
                >
                  <MessageSquare size={15} aria-hidden="true" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '16px 8px' }}>
            <div style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: 'var(--obw-emerald-tint)',
              color: 'var(--obw-emerald)',
              display: 'grid',
              placeItems: 'center',
              margin: '0 auto 14px'
            }}>
              <CheckCircle2 size={28} />
            </div>

            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--obw-navy)', marginBottom: 8 }}>
              Request Received
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--obw-ink-muted)', lineHeight: 1.5, marginBottom: 18 }}>
              Thank you, <strong>{name}</strong>. Our Dallas–Fort Worth team in <strong>{city}, TX</strong> will reach out to{' '}
              <strong>{phone}</strong> within 15 minutes.
            </p>

            <div style={{
              backgroundColor: 'var(--obw-bg)',
              padding: 14,
              borderRadius: 10,
              border: '1px solid var(--obw-border)',
              marginBottom: 18,
              textAlign: 'left',
              fontSize: '0.85rem',
              display: 'flex',
              flexDirection: 'column',
              gap: 6
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={14} color="var(--obw-accent)" aria-hidden="true" />
                <span>Direct Line: <strong>(754) 235-1214</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={14} color="var(--obw-accent)" aria-hidden="true" />
                <span>Email: <strong>contact@obwpools.com</strong></span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                onClick={handleSendToWhatsApp}
                className="obw-btn-primary"
                style={{ flex: 1, backgroundColor: '#16a34a' }}
              >
                <MessageSquare size={15} aria-hidden="true" />
                <span>Open in WhatsApp</span>
              </button>

              <button type="button" onClick={onClose} className="obw-btn-secondary">
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
