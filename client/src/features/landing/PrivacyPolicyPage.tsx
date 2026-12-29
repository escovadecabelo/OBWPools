import React from 'react';
import { ArrowLeft } from 'lucide-react';
import './landing.css';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="obw-landing" style={{ paddingBottom: 60 }}>
      <header className="obw-header">
        <div className="obw-header-inner">
          <a href="/" className="obw-brand">
            <span className="obw-brand-logo">
              <img src="/logo.png" alt="OBW Pools" />
            </span>
            <span>
              <span className="obw-brand-title" style={{ display: 'block' }}>
                OBW Pools
              </span>
              <span className="obw-brand-sub" style={{ display: 'block' }}>
                Privacy Policy
              </span>
            </span>
          </a>

          <a href="/" className="obw-btn-secondary">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Home</span>
          </a>
        </div>
      </header>

      <main className="obw-container" style={{ maxWidth: 780, paddingTop: 48 }}>
        <div className="obw-kicker">Legal &amp; Google Play Compliance</div>
        <h1 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.5rem)', fontWeight: 800, marginBottom: 10 }}>
          Privacy Policy — OBW Pools LLC
        </h1>
        <p style={{ color: 'var(--obw-ink-subtle)', fontSize: '0.9rem', marginBottom: 32 }}>
          Effective Date: December 29, 2026 · Applies to <strong>obwpools.com</strong> and the{' '}
          <strong>OBW Pools</strong> Android mobile application.
        </p>

        <div style={{
          backgroundColor: 'var(--obw-surface)',
          border: '1px solid var(--obw-border)',
          borderRadius: 12,
          padding: '28px 26px',
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          fontSize: '0.95rem',
          color: 'var(--obw-ink)'
        }}>
          <section>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: 8 }}>1. Information We Collect</h2>
            <p style={{ margin: 0, color: 'var(--obw-ink-muted)' }}>
              <strong>Website &amp; Quote Requests:</strong> When you request a pool cleaning quote on our website, we collect your name, phone number, email address (optional), city/ZIP code, and pool service notes solely to respond to your inquiry and schedule service.
            </p>
            <p style={{ margin: '10px 0 0', color: 'var(--obw-ink-muted)' }}>
              <strong>OBW Pools Android App (Field Technicians &amp; Route Operations):</strong> The mobile app is used by authorized pool technicians and operators to manage service routes, water chemistry logs, and service proof.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: 8 }}>2. Device Permissions (Camera &amp; Location)</h2>
            <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--obw-ink-muted)', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <li>
                <strong>Camera &amp; Photos (<code>CAMERA</code>, <code>READ_MEDIA_IMAGES</code>):</strong> Used only when a technician captures or attaches before-and-after service photos of a pool or equipment pad for customer proof-of-service reports. We do not access your camera or photo library in the background.
              </li>
              <li>
                <strong>Location (<code>ACCESS_FINE_LOCATION</code>, <code>ACCESS_COARSE_LOCATION</code>):</strong> Used only while the app is open to help technicians navigate to scheduled pool stops and verify route order. We do not sell location data or track users for advertising.
              </li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: 8 }}>3. How We Use &amp; Protect Data</h2>
            <p style={{ margin: 0, color: 'var(--obw-ink-muted)' }}>
              We do not sell, rent, or trade personal data to third parties. Data is used exclusively to deliver pool cleaning, water chemistry diagnostics, route navigation, and customer service summaries. All web traffic is encrypted via HTTPS/TLS.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: 8 }}>4. Data Retention &amp; Deletion Requests</h2>
            <p style={{ margin: 0, color: 'var(--obw-ink-muted)' }}>
              You may request access to, correction of, or deletion of your contact or service records at any time by contacting us at{' '}
              <a href="mailto:contact@obwpools.com" style={{ color: 'var(--obw-accent)', fontWeight: 700 }}>
                contact@obwpools.com
              </a>{' '}
              or calling <a href="tel:7542351214" style={{ color: 'var(--obw-accent)', fontWeight: 700 }}>(754) 235-1214</a>.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: 8 }}>5. Contact Us</h2>
            <p style={{ margin: 0, color: 'var(--obw-ink-muted)' }}>
              <strong>OBW Pools LLC</strong><br />
              Frisco, TX · Dallas–Fort Worth Metroplex<br />
              Email: contact@obwpools.com · Phone: (754) 235-1214
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};
