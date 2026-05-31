import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layout, FileCode2, Zap, FileDown, ShieldCheck, GitMerge, Link } from 'lucide-react';

const featuresData = [
  {
    icon: <Cpu size={24} style={{ color: '#3b82f6' }} />,
    title: 'Deep Django Introspection',
    description: 'Automatically scans installed apps and projects to map database fields and complex relationships (ForeignKey, O2O, M2M).'
  },
  {
    icon: <Layout size={24} style={{ color: '#8b5cf6' }} />,
    title: 'Premium Vector Canvas',
    description: 'Enjoy beautiful collision-free theme colors, dynamic natural full-height table cards, and unclipped handles with micro-pixel accuracy.'
  },
  {
    icon: <GitMerge size={24} style={{ color: '#06b6d4' }} />,
    title: 'Dynamic Layout Switch',
    description: 'Toggle the visual flow between Horizontal and Vertical directions dynamically with Dagre graph positioning and local storage persistence.'
  },
  {
    icon: <Link size={24} style={{ color: '#fbbf24' }} />,
    title: 'Interactive Edges',
    description: 'Hover and click relationship connector lines to view specific details like mapping type, source/target, and related_name properties.'
  },
  {
    icon: <FileDown size={24} style={{ color: '#10b981' }} />,
    title: 'Professional HD Export',
    description: 'Export Retina-grade diagrams scaled to standard A4 page limits, utilizing 95% file size optimization and automatic orientation matching.'
  },
  {
    icon: <ShieldCheck size={24} style={{ color: '#f43f5e' }} />,
    title: 'Smart State Persistence',
    description: 'Drag coordinates are automatically locked to your browser local storage, restoring your workspace layout across system refreshes.'
  },
  {
    icon: <Zap size={24} style={{ color: '#ec4899' }} />,
    title: 'Conflict-Free Binding',
    description: 'Avoid local port conflicts; the Flask server auto-detects socket blocks and dynamically increments ports up to 10 times to bind successfully.'
  },
  {
    icon: <FileCode2 size={24} style={{ color: '#6366f1' }} />,
    title: 'Diagnostics & Filtering',
    description: 'Toggle a statistics dashboard showing active Django field breakdowns, while suppressing noise-heavy default system apps.'
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

const cardVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15
    }
  }
};

export const Features = () => {
  return (
    <section className="section" id="features" style={{ backgroundColor: 'var(--color-surface)' }}>
      {/* Visual background details */}
      <div className="grid-overlay" />
      <div className="ambient-glow ambient-primary" style={{ top: '20%', left: '10%' }} />
      <div className="ambient-glow ambient-secondary" style={{ bottom: '10%', right: '10%' }} />

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 5rem auto' }}>
          <h2 
            style={{ 
              fontSize: '2.5rem', 
              fontWeight: 800, 
              color: '#ffffff',
              marginBottom: '1rem',
              letterSpacing: '-0.03em',
              fontFamily: 'var(--font-display)'
            }}
          >
            Engineering <span className="gradient-text">Powerhouse</span> Features
          </h2>
          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--color-muted)',
              lineHeight: 1.6,
              fontFamily: 'var(--font-body)'
            }}
          >
            Django ERD Studio is built with modern developer workflows in mind. Visual schema introspection backed by high-performance canvas engines.
          </p>
        </div>

        {/* Features Cards Grid */}
        <motion.div 
          className="grid-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {featuresData.map((feat, idx) => (
            <motion.div
              key={idx}
              className="glass-card"
              variants={cardVariants}
              whileHover={{ 
                y: -6,
                borderColor: 'var(--color-border-hover)',
                boxShadow: '0 20px 40px -15px rgba(59, 130, 246, 0.15)'
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                height: '100%'
              }}
            >
              {/* Icon Holder */}
              <div 
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {feat.icon}
              </div>

              {/* Title & Desc */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <h3 
                  style={{ 
                    fontSize: '1.15rem', 
                    color: '#ffffff', 
                    fontWeight: 700,
                    fontFamily: 'var(--font-display)'
                  }}
                >
                  {feat.title}
                </h3>
                <p 
                  style={{ 
                    fontSize: '0.9rem', 
                    color: 'var(--color-muted)', 
                    lineHeight: 1.5,
                    fontFamily: 'var(--font-body)'
                  }}
                >
                  {feat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Features;
