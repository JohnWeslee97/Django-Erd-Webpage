import React from 'react';
import { motion } from 'framer-motion';
import { Database, Cpu, Layout, FileCode2, ArrowRight } from 'lucide-react';

const archNodes = [
  {
    icon: <Database size={24} style={{ color: '#3b82f6' }} />,
    title: 'Django Project',
    desc: 'Introspects project models, fields, and complex relationships (ForeignKey, O2O, M2M) at startup.',
    color: '#3b82f6'
  },
  {
    icon: <Cpu size={24} style={{ color: '#8b5cf6' }} />,
    title: 'Flask API Server',
    desc: 'Bridges the Django context to the browser, serving schema metadata with cache-busting headers.',
    color: '#8b5cf6'
  },
  {
    icon: <Layout size={24} style={{ color: '#06b6d4' }} />,
    title: 'Dagre Layout Sorting',
    desc: 'Programmatically auto-calculates collision-free coordinates and stores positions in localStorage.',
    color: '#06b6d4'
  },
  {
    icon: <FileCode2 size={24} style={{ color: '#10b981' }} />,
    title: 'Interactive Exporter',
    desc: 'Renders the responsive vector canvas, offering high-fidelity optimized A4 PNG/PDF outputs.',
    color: '#10b981'
  }
];

export const Architecture = () => {
  return (
    <section className="section" id="architecture" style={{ background: 'var(--color-background)' }}>
      <div className="grid-overlay" />
      <div className="ambient-glow ambient-accent" style={{ top: '40%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.08 }} />

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* Title */}
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 5rem auto' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>
            System <span className="gradient-text">Architecture</span>
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: '1.1rem', fontFamily: 'var(--font-body)' }}>
            How Django ERD Studio interacts with your project codebase to introspect database models and relationships.
          </p>
        </div>

        {/* Layout Flow */}
        <div 
          style={{ 
            display: 'flex', 
            flexDirection: 'row',
            alignItems: 'center', 
            justifyContent: 'space-between', 
            gap: '1rem',
            position: 'relative'
          }}
          className="flow-container"
        >
          {archNodes.map((node, index) => {
            const isLast = index === archNodes.length - 1;

            return (
              <React.Fragment key={index}>
                {/* Node Card */}
                <motion.div
                  className="glass-card"
                  whileHover={{ y: -4, borderColor: node.color }}
                  style={{
                    flex: 1,
                    minWidth: '220px',
                    padding: '1.75rem',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1rem',
                    background: 'rgba(17, 24, 39, 0.4)',
                    borderColor: 'rgba(255, 255, 255, 0.05)',
                    zIndex: 2
                  }}
                >
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '50%',
                      background: `rgba(${node.color === '#3b82f6' ? '59,130,246' : node.color === '#8b5cf6' ? '139,92,246' : node.color === '#06b6d4' ? '6,182,212' : '16,185,129'}, 0.1)`,
                      border: `1px solid ${node.color}50`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: `0 0 15px ${node.color}20`
                    }}
                  >
                    {node.icon}
                  </div>

                  <div>
                    <h3 style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 700, marginBottom: '0.4rem', fontFamily: 'var(--font-display)' }}>
                      {node.title}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', lineHeight: 1.5, fontFamily: 'var(--font-body)' }}>
                      {node.desc}
                    </p>
                  </div>
                </motion.div>

                {/* Animated Arrow Connector (hide on last item) */}
                {!isLast && (
                  <div 
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '60px',
                      height: '40px',
                      position: 'relative'
                    }}
                    className="flow-arrow"
                  >
                    <svg width="40" height="20" viewBox="0 0 40 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path 
                        d="M0 10H36" 
                        stroke="url(#arrow-grad)" 
                        strokeWidth="2" 
                        strokeDasharray="4 4" 
                        style={{ animation: 'flow-dash 1.5s linear infinite' }} 
                      />
                      <path d="M30 5L37 10L30 15" stroke={node.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      
                      <defs>
                        <linearGradient id="arrow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor={node.color} />
                          <stop offset="100%" stopColor={archNodes[index + 1].color} />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

      </div>

      <style>{`
        @media (max-width: 1024px) {
          .flow-container {
            flex-direction: column !important;
            gap: 2.5rem !important;
          }
          .flow-arrow {
            transform: rotate(90deg) !important;
            height: 20px !important;
            width: 40px !important;
            margin: -0.5rem 0 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Architecture;
