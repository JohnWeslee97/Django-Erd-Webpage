import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Network, Zap, Cpu, Award } from 'lucide-react';

const statsData = [
  {
    icon: <Layers size={20} style={{ color: '#3b82f6' }} />,
    value: '10k+',
    label: 'Models Visualized',
    color: '#3b82f6'
  },
  {
    icon: <Network size={20} style={{ color: '#8b5cf6' }} />,
    value: '50k+',
    label: 'Relations Map Auto-synced',
    color: '#8b5cf6'
  },
  {
    icon: <Zap size={20} style={{ color: '#06b6d4' }} />,
    value: '< 150ms',
    label: 'Retina-Grade Export Speed',
    color: '#06b6d4'
  },
  {
    icon: <Cpu size={20} style={{ color: '#10b981' }} />,
    value: '390 KB',
    label: 'Wheel Package Weight',
    color: '#10b981'
  },
  {
    icon: <Award size={20} style={{ color: '#f43f5e' }} />,
    value: '3.2 to 5.x',
    label: 'Supported Django Versions',
    color: '#f43f5e'
  }
];

export const Statistics = () => {
  return (
    <section className="section" id="statistics" style={{ background: 'var(--color-surface)' }}>
      <div className="grid-overlay" />
      <div className="ambient-glow ambient-primary" style={{ top: '10%', right: '10%' }} />

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* Responsive Flex/Grid of Stats */}
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem'
          }}
        >
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              className="glass-card"
              whileHover={{ y: -5, borderColor: stat.color }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                padding: '2.5rem 1.5rem',
                gap: '1rem',
                background: 'rgba(3, 7, 18, 0.4)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                position: 'relative'
              }}
            >
              {/* Top Icon Circle */}
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {stat.icon}
              </div>

              {/* Big Stat Value */}
              <div 
                style={{ 
                  fontSize: '2.75rem', 
                  fontWeight: 900, 
                  color: '#fff',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.04em',
                  lineHeight: 1
                }}
              >
                {stat.value}
              </div>

              {/* Stat Label */}
              <div 
                style={{ 
                  fontSize: '0.85rem', 
                  color: 'var(--color-muted)',
                  fontWeight: 600,
                  fontFamily: 'var(--font-body)'
                }}
              >
                {stat.label}
              </div>

              {/* Underlying micro border indicator */}
              <div 
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '20%',
                  right: '20%',
                  height: '2px',
                  background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)`
                }}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Statistics;
