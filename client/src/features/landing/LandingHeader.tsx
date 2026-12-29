import React, { useState } from 'react';
import { Phone, Menu, X, Lock } from 'lucide-react';

const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Plans' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' }
];

interface LandingHeaderProps {
  onOpenQuote: () => void;
}

export const LandingHeader: React.FC<LandingHeaderProps> = ({ onOpenQuote }) => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      {/* Paid-traffic local route availability bar */}
      <div className="obw-top-strip">
        <span className="obw-top-strip-dot" aria-hidden="true" />
        <strong>DFW Weekly Routes Open:</strong> Frisco · Plano · McKinney · Southlake · Prosper —{' '}
        <span style={{ color: '#93c5fd' }}>First inspection &amp; water lab free</span>
      </div>

      <header className="obw-header">
        <div className="obw-header-inner">
          <a href="#top" className="obw-brand" onClick={close}>
            <span className="obw-brand-logo">
              <img src="/logo.png" alt="OBW Pools" />
            </span>
            <span>
              <span className="obw-brand-title" style={{ display: 'block' }}>
                OBW Pools
              </span>
              <span className="obw-brand-sub" style={{ display: 'block' }}>
                Residential Pool Cleaning &amp; Care
              </span>
            </span>
          </a>

          <nav className="obw-nav" aria-label="Primary navigation">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="obw-header-actions">
            <a href="tel:7542351214" className="obw-phone-link">
              <Phone size={15} aria-hidden="true" />
              <span>(754) 235-1214</span>
            </a>
            <button type="button" className="obw-btn-primary" onClick={onOpenQuote}>
              Get Free Quote
            </button>
            <a
              href="/portal"
              title="CRM & Technician Portal"
              aria-label="CRM & Technician Portal"
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                border: '1px solid var(--obw-border-strong)',
                backgroundColor: 'var(--obw-surface)',
                color: 'var(--obw-ink-muted)',
                display: 'grid',
                placeItems: 'center',
                textDecoration: 'none',
                flexShrink: 0
              }}
            >
              <Lock size={14} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="obw-menu-btn"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="obw-mobile-drawer">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} onClick={close}>
                {item.label}
              </a>
            ))}
            <a href="tel:7542351214" onClick={close}>
              Call (754) 235-1214
            </a>
            <a href="/portal" onClick={close} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Lock size={14} aria-hidden="true" />
              <span>CRM / Staff Portal</span>
            </a>
            <button
              type="button"
              className="obw-btn-primary"
              style={{ marginTop: 10, width: '100%' }}
              onClick={() => {
                close();
                onOpenQuote();
              }}
            >
              Get Free Quote
            </button>
          </div>
        )}
      </header>
    </>
  );
};
