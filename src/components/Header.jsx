import React, { useState, useEffect } from 'react';
import { Star, ExternalLink, Menu, X } from 'lucide-react';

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

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'var(--transition-smooth)',
        background: isScrolled ? 'rgba(3, 7, 18, 0.75)' : 'transparent',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'none',
      }}
    >
      <div 
        className="container" 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'between',
          justifyContent: 'space-between', 
          height: '4.5rem' 
        }}
      >
        {/* Logo */}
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
          <div style={{ position: 'relative', display: 'flex' }}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="10" height="10" rx="2.5" fill="#3b82f6" fillOpacity="0.8" stroke="#3b82f6" strokeWidth="1.5" />
              <rect x="20" y="2" width="10" height="10" rx="2.5" fill="#8b5cf6" fillOpacity="0.8" stroke="#8b5cf6" strokeWidth="1.5" />
              <rect x="11" y="20" width="10" height="10" rx="2.5" fill="#06b6d4" fillOpacity="0.8" stroke="#06b6d4" strokeWidth="1.5" />
              <path d="M12 7H20" stroke="#f9fafb" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M7 12V20H11" stroke="#f9fafb" strokeWidth="1.5" strokeDasharray="3 3" />
            </svg>
            <div 
              style={{
                position: 'absolute',
                top: -2,
                right: -2,
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: '#10b981',
                boxShadow: '0 0 6px #10b981'
              }}
            />
          </div>
          <span style={{ letterSpacing: '-0.03em' }}>
            Django <span className="gradient-text">ERD Studio</span>
          </span>
        </a>

        {/* Center Desktop Navigation Links */}
        <nav 
          style={{ 
            display: 'none', 
            alignItems: 'center', 
            gap: '2rem' 
          }}
          className="desktop-nav"
        >
          {['Features', 'Showcase', 'GitHub'].map((item) => {
            const href = item === 'GitHub' 
              ? 'https://github.com/JohnWeslee97/django-erd-studio' 
              : `#${item.toLowerCase()}`;
            const isExternal = item === 'GitHub';
            return (
              <a
                key={item}
                href={href}
                target={isExternal ? '_blank' : '_self'}
                rel={isExternal ? 'noopener noreferrer' : ''}
                style={{
                  color: 'var(--color-muted)',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'var(--transition-fast)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
                onMouseEnter={(e) => e.target.style.color = '#f9fafb'}
                onMouseLeave={(e) => e.target.style.color = 'var(--color-muted)'}
              >
                {item}
                {isExternal && <ExternalLink size={12} style={{ opacity: 0.6 }} />}
              </a>
            );
          })}
        </nav>

        {/* Right Buttons */}
        <div 
          style={{ 
            display: 'none', 
            alignItems: 'center', 
            gap: '1rem' 
          }}
          className="desktop-actions"
        >
          <a
            href="https://github.com/JohnWeslee97/django-erd-studio"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              color: '#f9fafb',
              fontSize: '0.85rem',
              fontWeight: 600,
              textDecoration: 'none',
              transition: 'var(--transition-fast)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
            }}
          >
            <GithubIcon size={16} />
            <span>Star</span>
            <div 
              style={{ 
                background: 'rgba(59, 130, 246, 0.15)', 
                color: '#3b82f6', 
                padding: '0.1rem 0.4rem', 
                borderRadius: '4px',
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '2px',
                fontWeight: 700
              }}
            >
              <Star size={10} fill="#3b82f6" />
              <span>1.2k</span>
            </div>
          </a>
          
          <a href="#installation" className="btn btn-primary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}>
            Get Started
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'block',
            background: 'none',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            padding: '0.25rem'
          }}
          className="mobile-trigger"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '4.5rem',
            left: 0,
            right: 0,
            background: '#030712',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            padding: '1.5rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            zIndex: 99,
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          {['Features', 'Showcase'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                color: '#9ca3af',
                textDecoration: 'none',
                fontSize: '1rem',
                fontWeight: 500
              }}
            >
              {item}
            </a>
          ))}
          <a
            href="https://github.com/JohnWeslee97/django-erd-studio"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#9ca3af',
              textDecoration: 'none',
              fontSize: '1rem',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            GitHub <ExternalLink size={14} />
          </a>
          <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.05)' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <a
              href="https://github.com/JohnWeslee97/django-erd-studio"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: '0.6rem',
                borderRadius: '6px',
                color: '#fff',
                fontSize: '0.9rem',
                textDecoration: 'none'
              }}
            >
              <GithubIcon size={16} /> Star on GitHub
            </a>
            <a
              href="#installation"
              onClick={() => setMobileMenuOpen(false)}
              className="btn btn-primary"
              style={{ padding: '0.6rem', fontSize: '0.9rem', textAlign: 'center' }}
            >
              Get Started
            </a>
          </div>
        </div>
      )}

      {/* CSS overrides inside style tag to enable responsive styles without Tailwind */}
      <style>{`
        @media (min-width: 769px) {
          .desktop-nav { display: flex !important; }
          .desktop-actions { display: flex !important; }
          .mobile-trigger { display: none !important; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </header>
  );
};

export default Header;
