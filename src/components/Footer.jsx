import React from 'react';
import { Terminal, Star, Heart } from 'lucide-react';

const GithubIcon = ({ size = 20, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const Footer = () => {
  return (
    <footer 
      style={{ 
        background: 'radial-gradient(circle at bottom, rgba(139, 92, 246, 0.08) 0%, transparent 60%), var(--color-background)',
        borderTop: '1px solid var(--color-border)',
        paddingTop: '6rem',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="grid-overlay" />

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* Final CTA Banner */}
        <div 
          className="glass-card glow-secondary"
          style={{
            background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.9) 0%, rgba(11, 15, 25, 0.9) 100%)',
            textAlign: 'center',
            padding: '4rem 2rem',
            borderRadius: '24px',
            marginBottom: '6rem',
            border: '1px solid rgba(139, 92, 246, 0.2)'
          }}
        >
          <h2 
            style={{ 
              fontSize: '3rem', 
              fontWeight: 850, 
              color: '#fff', 
              marginBottom: '1rem',
              letterSpacing: '-0.04em',
              fontFamily: 'var(--font-display)'
            }}
          >
            Build Better Django Databases
          </h2>
          <p 
            style={{ 
              color: 'var(--color-muted)', 
              fontSize: '1.25rem', 
              marginBottom: '2.5rem',
              maxWidth: '550px',
              margin: '0 auto 2.5rem auto',
              fontFamily: 'var(--font-body)'
            }}
          >
            Transform database planning into a visual experience. Get started today.
          </p>

          <a 
            href="#installation" 
            className="btn btn-primary"
            style={{ padding: '1rem 2rem', fontSize: '1rem' }}
          >
            <Terminal size={18} />
            <span>Install Django ERD Studio</span>
          </a>
        </div>

        {/* Footer Navigation Grid */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: '2fr 1fr 1fr 1fr', 
            gap: '4rem',
            paddingBottom: '4rem',
            borderBottom: '1px solid var(--color-border)'
          }}
          className="footer-grid"
        >
          {/* Brand Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <a 
              href="#" 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.75rem', 
                textDecoration: 'none', 
                color: '#fff',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.25rem'
              }}
            >
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="10" height="10" rx="2.5" fill="#3b82f6" fillOpacity="0.8" stroke="#3b82f6" strokeWidth="1.5" />
                <rect x="20" y="2" width="10" height="10" rx="2.5" fill="#8b5cf6" fillOpacity="0.8" stroke="#8b5cf6" strokeWidth="1.5" />
                <rect x="11" y="20" width="10" height="10" rx="2.5" fill="#06b6d4" fillOpacity="0.8" stroke="#06b6d4" strokeWidth="1.5" />
              </svg>
              <span>Django <span className="gradient-text">ERD Studio</span></span>
            </a>
            <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', lineHeight: 1.6, fontFamily: 'var(--font-body)' }}>
              A visual schema planner and Concrete Syntax Tree generator. Designed for rapid database engineering in Django environments.
            </p>
            {/* Social link */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <a 
                href="https://github.com/JohnWeslee97/django-erd-studio" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: 'var(--color-muted)', transition: 'var(--transition-fast)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-muted)'}
              >
                <GithubIcon size={20} />
              </a>
            </div>
          </div>

          {/* Links Column 1: Product */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Product</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
              <a href="#features" style={{ color: 'var(--color-muted)', textDecoration: 'none', transition: 'var(--transition-fast)' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--color-muted)'}>Features</a>
              <a href="#showcase" style={{ color: 'var(--color-muted)', textDecoration: 'none', transition: 'var(--transition-fast)' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--color-muted)'}>Showcase</a>
             
            </div>
          </div>

          {/* Links Column 2: Resources */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Resources</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
              
              <a href="https://github.com/JohnWeslee97/django-erd-studio" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-muted)', textDecoration: 'none', transition: 'var(--transition-fast)' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--color-muted)'}>GitHub Repository</a>
              <a href="https://pypi.org/project/django-erd-studio/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-muted)', textDecoration: 'none', transition: 'var(--transition-fast)' }} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='var(--color-muted)'}>PyPI Package</a>
            </div>
          </div>

         

        </div>

        {/* Bottom copyright */}
        <div 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            padding: '2.5rem 0',
            fontSize: '0.85rem',
            color: 'var(--color-muted)',
            fontFamily: 'var(--font-body)'
          }}
          className="footer-bottom"
        >
          <span>&copy; {new Date().getFullYear()} Django ERD Studio. All rights reserved.</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Built for Django Developers with <Heart size={12} style={{ color: '#f43f5e', fill: '#f43f5e' }} />
          </span>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .footer-bottom {
            flex-direction: column !important;
            gap: 1rem !important;
            text-align: center !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
