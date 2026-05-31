import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const TwitterIcon = ({ size = 20, ...props }) => (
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
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const testimonialsData = [
  {
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80',
    name: 'Sarah Chen',
    handle: '@sarah_codes',
    role: 'Tech Lead',
    company: 'Scribe (YC W24)',
    text: 'Building database structures in Django is usually a repetitive chore. Django ERD Studio lets me plan visually and write clean models.py files in seconds. The LibCST integration is magic—my hand-written docstrings and custom helper functions are completely untouched.'
  },
  {
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
    name: 'Marcus Vance',
    handle: '@marcus_v',
    role: 'Senior Django Developer',
    company: 'Stripe',
    text: 'I was skeptical of visual generators because they always output messy string-templated garbage. ERD Studio does this cleanly by building concrete syntax trees. Toggling null=True on the canvas translates to exact AST insertions. This is the future of database modeling.'
  },
  {
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&h=100&q=80',
    name: 'Liam O\'Connor',
    handle: '@liam_oc',
    role: 'Lead Architect',
    company: 'Railway.app',
    text: 'Visual schema planning is essential for large microservices. Having a tool that introspects active code, builds vector diagrams, and syncs edits back to the workspace saves us hours. It looks as polished as Vercel or React Flow. Amazing work.'
  }
];

export const Testimonials = () => {
  return (
    <section className="section" id="testimonials" style={{ background: 'var(--color-background)' }}>
      <div className="grid-overlay" />
      <div className="ambient-glow ambient-secondary" style={{ top: '20%', left: '10%' }} />

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* Title */}
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 5rem auto' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>
            Loved by <span className="gradient-text">Developers</span>
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: '1.1rem', fontFamily: 'var(--font-body)' }}>
            Read how engineers are optimizing their Django database architectures and speeding up schema planning.
          </p>
        </div>

        {/* Testimonial Feed */}
        <div className="grid-3">
          {testimonialsData.map((t, idx) => (
            <motion.div
              key={idx}
              className="glass-card"
              whileHover={{ y: -5, borderColor: 'var(--color-border-hover)' }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                background: 'rgba(17, 24, 39, 0.4)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                justifyContent: 'space-between',
                height: '100%'
              }}
            >
              {/* Review Text */}
              <p style={{ fontSize: '0.95rem', color: '#e5e7eb', lineHeight: 1.6, fontFamily: 'var(--font-body)' }}>
                "{t.text}"
              </p>

              {/* Developer Profile */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img 
                    src={t.avatar} 
                    alt={t.name} 
                    style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)' }} 
                  />
                  <div>
                    <h4 style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 700, fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {t.name}
                      <ShieldCheck size={14} style={{ color: '#3b82f6' }} />
                    </h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)', display: 'block' }}>
                      {t.role} at <strong style={{ color: '#e5e7eb' }}>{t.company}</strong>
                    </span>
                  </div>
                </div>
                
                <a 
                  href={`https://twitter.com/${t.handle.slice(1)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#64748b', transition: 'var(--transition-fast)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#38bdf8'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#64748b'}
                >
                  <TwitterIcon size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
