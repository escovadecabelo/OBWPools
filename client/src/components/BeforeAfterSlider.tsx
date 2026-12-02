import React, { useState, useRef, useCallback } from 'react';
import { MoveHorizontal, CheckCircle2 } from 'lucide-react';

interface TransformationCase {
  id: string;
  title: string;
  location: string;
  problem: string;
  solution: string;
  beforeImg: string;
  afterImg: string;
  beforeFilter: string;
  resultBadge: string;
}

const CASES: TransformationCase[] = [
  {
    id: 'case-1',
    title: 'Green Algae Recovery',
    location: 'Frisco, TX',
    problem: 'Zero free chlorine and heavy algae bloom after a 2-week vacation.',
    solution: 'Oxidizer shock, wall brushing, filter clean, and LSI rebalance in 48 hours.',
    beforeImg: 'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?w=1200&auto=format&fit=crop&q=80',
    afterImg: 'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?w=1200&auto=format&fit=crop&q=80',
    beforeFilter: 'hue-rotate(68deg) saturate(1.4) brightness(0.65) contrast(0.85) blur(1px)',
    resultBadge: 'pH 7.4 · FC 3.5 ppm · Swim-Safe in 48 hrs'
  },
  {
    id: 'case-2',
    title: 'Saltwater Cloudiness Fix',
    location: 'Southlake, TX',
    problem: 'Salt cell shutting off and hazy water from calcium scaling and high pH.',
    solution: 'Salt cell acid descale, cartridge rinse, and alkalinity buffering.',
    beforeImg: 'https://images.unsplash.com/photo-1562778612-e1e0cda9915c?w=1200&auto=format&fit=crop&q=80',
    afterImg: 'https://images.unsplash.com/photo-1562778612-e1e0cda9915c?w=1200&auto=format&fit=crop&q=80',
    beforeFilter: 'saturate(0.45) brightness(0.88) contrast(0.78) blur(2px)',
    resultBadge: 'LSI +0.02 · Salt Cell Output Restored'
  },
  {
    id: 'case-3',
    title: 'Post-Storm HOA Cleanup',
    location: 'Plano, TX',
    problem: 'Heavy oak pollen, dirt runoff, and leaves after severe North Texas storms.',
    solution: 'Deep netting, vacuum to waste, enzymatic clarifier, and filter backwash.',
    beforeImg: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=1200&auto=format&fit=crop&q=80',
    afterImg: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=1200&auto=format&fit=crop&q=80',
    beforeFilter: 'sepia(0.45) brightness(0.7) contrast(0.9) blur(1px)',
    resultBadge: 'HOA Pool Cleared Same Week'
  }
];

export const BeforeAfterSlider: React.FC = () => {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = CASES[activeCaseIndex];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 4) percentage = 4;
    if (percentage > 96) percentage = 96;
    setSliderPosition(percentage);
  }, []);

  return (
    <div style={{ width: '100%', maxWidth: 980, margin: '0 auto' }}>
      {/* Case Selector Tabs */}
      <div style={{
        display: 'flex',
        gap: 8,
        marginBottom: 16,
        overflowX: 'auto',
        padding: '2px 0 8px',
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none'
      }}>
        {CASES.map((item, idx) => {
          const active = activeCaseIndex === idx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveCaseIndex(idx);
                setSliderPosition(50);
              }}
              style={{
                padding: '9px 16px',
                borderRadius: 8,
                fontSize: '0.84rem',
                fontWeight: 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                border: active ? '1px solid var(--obw-navy)' : '1px solid var(--obw-border)',
                backgroundColor: active ? 'var(--obw-navy)' : 'var(--obw-surface)',
                color: active ? '#ffffff' : 'var(--obw-ink-muted)',
                transition: 'all 0.15s ease'
              }}
            >
              {item.title} · {item.location}
            </button>
          );
        })}
      </div>

      {/* Interactive Comparison Frame */}
      <div
        ref={containerRef}
        onClick={(e) => handleMove(e.clientX)}
        onMouseMove={(e) => { if (isDragging) handleMove(e.clientX); }}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onTouchStart={(e) => {
          setIsDragging(true);
          if (e.touches.length > 0) handleMove(e.touches[0].clientX);
        }}
        onTouchMove={(e) => {
          if (e.touches.length > 0) handleMove(e.touches[0].clientX);
        }}
        onTouchEnd={() => setIsDragging(false)}
        style={{
          position: 'relative',
          width: '100%',
          height: 'clamp(280px, 46vw, 440px)',
          borderRadius: 12,
          overflow: 'hidden',
          cursor: isDragging ? 'ew-resize' : 'pointer',
          userSelect: 'none',
          WebkitUserSelect: 'none',
          border: '1px solid var(--obw-border)',
          touchAction: 'pan-y'
        }}
      >
        {/* AFTER */}
        <img
          src={activeCase.afterImg}
          alt={`${activeCase.title} after OBW Pools service`}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            pointerEvents: 'none'
          }}
        />

        <div style={{
          position: 'absolute',
          top: 14,
          right: 14,
          backgroundColor: 'rgba(11, 29, 51, 0.88)',
          padding: '5px 12px',
          borderRadius: 6,
          color: '#34d399',
          fontSize: '0.74rem',
          fontWeight: 800,
          letterSpacing: '0.04em',
          zIndex: 5
        }}>
          AFTER
        </div>

        {/* BEFORE */}
        <div style={{
          position: 'absolute',
          inset: 0,
          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
          overflow: 'hidden',
          pointerEvents: 'none'
        }}>
          <img
            src={activeCase.beforeImg}
            alt={`${activeCase.title} before service`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: activeCase.beforeFilter
            }}
          />
          <div style={{
            position: 'absolute',
            top: 14,
            left: 14,
            backgroundColor: 'rgba(11, 29, 51, 0.88)',
            padding: '5px 12px',
            borderRadius: 6,
            color: '#fca5a5',
            fontSize: '0.74rem',
            fontWeight: 800,
            letterSpacing: '0.04em',
            zIndex: 5
          }}>
            BEFORE
          </div>
        </div>

        {/* Divider & Handle */}
        <div style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${sliderPosition}%`,
          width: 2,
          backgroundColor: '#ffffff',
          boxShadow: '0 0 10px rgba(0,0,0,0.45)',
          transform: 'translateX(-50%)',
          zIndex: 10,
          pointerEvents: 'none'
        }}>
          <div
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 42,
              height: 42,
              borderRadius: '50%',
              backgroundColor: 'var(--obw-navy)',
              border: '2px solid #ffffff',
              boxShadow: '0 4px 14px rgba(0,0,0,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'ew-resize',
              color: '#ffffff',
              pointerEvents: 'auto'
            }}
          >
            <MoveHorizontal size={18} aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Case Details */}
      <div style={{
        marginTop: 14,
        backgroundColor: 'var(--obw-surface)',
        borderRadius: 10,
        padding: '18px 20px',
        border: '1px solid var(--obw-border)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: 16,
        alignItems: 'center'
      }}>
        <div>
          <div style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--obw-navy)', marginBottom: 4 }}>
            {activeCase.title} · {activeCase.location}
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--obw-ink-muted)' }}>
            <strong style={{ color: '#991b1b' }}>Initial Issue:</strong> {activeCase.problem}
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.85rem', color: 'var(--obw-ink-muted)', marginBottom: 6 }}>
            <strong style={{ color: 'var(--obw-emerald)' }}>OBW Fix:</strong> {activeCase.solution}
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--obw-accent)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <CheckCircle2 size={14} aria-hidden="true" />
            <span>{activeCase.resultBadge}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
