import React from 'react';
import { ArrowRight, Database, Code } from 'lucide-react';

export const Hero = () => {
  return (
    <section 
      style={{
        position: 'relative',
        padding: '6rem 0 8rem 0',
        background: 'radial-gradient(circle at top, rgba(59, 130, 246, 0.08) 0%, transparent 50%), var(--color-background)',
        overflow: 'hidden',
        borderBottom: '1px solid var(--color-border)'
      }}
      id="hero"
    >
      {/* Decorative Grid Overlay */}
      <div className="grid-overlay" />
      
      {/* Floating Ambient Glows */}
      <div className="ambient-glow ambient-primary" />
      <div className="ambient-glow ambient-secondary" />

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* Sub-header badge */}
        <div style={{ textAlign: 'center' }}>
          <div 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              background: 'rgba(59, 130, 246, 0.1)',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              padding: '0.4rem 0.8rem',
              borderRadius: '9999px',
              color: '#60a5fa',
              fontSize: '0.8rem',
              fontWeight: 600,
              fontFamily: 'var(--font-mono)',
              marginBottom: '2rem',
              boxShadow: '0 0 15px rgba(59, 130, 246, 0.1)'
            }}
          >
            <Database size={14} />
            <span > Django-Erd-Studio v1.0.4 </span>
          </div>
        </div>

        {/* Massive Headline */}
        <div style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto 3.5rem auto' }}>
          <h1 
            style={{ 
              fontSize: '4.5rem', 
              lineHeight: 1.1, 
              fontWeight: 850, 
              marginBottom: '1rem',
              color: '#ffffff',
              letterSpacing: '-0.04em',
              fontFamily: 'var(--font-display)'
            }}
          >
            Introspect Django Models
            <br />
            <span className="gradient-text">Visually</span>
          </h1>
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: 700,
              color: '#9ca3af',
              letterSpacing: '-0.03em',
              marginBottom: '1.5rem',
              fontFamily: 'var(--font-display)'
            }}
          >
            Visualize Database Relationships Instantly
          </h2>
          <p
            style={{
              fontSize: '1.25rem',
              color: 'var(--color-muted)',
              lineHeight: 1.6,
              maxWidth: '650px',
              margin: '0 auto',
              fontFamily: 'var(--font-body)'
            }}
          >
            Automatically map database fields and complex relationships (ForeignKey, O2O, M2M) on a high-performance interactive vector canvas.
          </p>

          {/* CTA Buttons */}
          <div 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '1rem',
              marginTop: '2.5rem'
            }}
          >
            <a href="#installation" className="btn btn-primary">
              <span>Get Started</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          #hero h1 {
            font-size: 2.75rem !important;
          }
          #hero h2 {
            font-size: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
