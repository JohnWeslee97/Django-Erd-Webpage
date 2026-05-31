import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';

const faqData = [
  {
    question: 'What role does LibCST play in the backend?',
    answer: 'LibCST (Concrete Syntax Tree) parses your project\'s Django model source files into a structured syntax tree to statically analyze database fields and complex relationships. It runs alongside active Django introspection without editing or writing to your source code, ensuring absolute file safety.'
  },
  {
    question: 'Is Django ERD Studio purely a visualizer, or can I edit models inside the UI?',
    answer: 'Django ERD Studio is a high-performance introspection and visualization tool. The interactive canvas is read-only to ensure absolute code and database safety. While you can drag, rearrange, and lock table layouts (which are persisted automatically in local storage), any schema updates or new model declarations must be written in code directly.'
  },
  {
    question: 'Does the local server add database connection overhead?',
    answer: 'No. The management command boots a lightweight local Flask bridge that queries your Django model registry in memory. It does not poll or hammer your production database—making it completely safe to run in active development environments.'
  },
  {
    question: 'How does local layout persistence work?',
    answer: 'Your custom coordinates, layout configurations, and drag positions are saved to your browser\'s localStorage. When you return or restart the Django server, your visual layout is restored exactly as you left it.'
  },
  {
    question: 'Which Django and Python versions are supported?',
    answer: 'Django ERD Studio supports Python 3.9 through 3.12 and Django 3.2 LTS up to the latest 5.x releases. It adapts dynamically to field syntax specifications based on your active Django version.'
  }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="section section-dark" id="docs">
      <div className="grid-overlay" />
      <div className="ambient-glow ambient-accent" style={{ bottom: '-15%', left: '30%', opacity: 0.08 }} />

      <div className="container" style={{ position: 'relative', zIndex: 5, maxWidth: '800px' }}>
        
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '6px', 
              background: 'rgba(59, 130, 246, 0.1)', 
              border: '1px solid rgba(59, 130, 246, 0.2)', 
              color: '#60a5fa', 
              padding: '0.35rem 0.7rem', 
              borderRadius: '6px', 
              fontSize: '0.75rem', 
              fontFamily: 'var(--font-mono)',
              marginBottom: '1rem',
              fontWeight: 600
            }}
          >
            <HelpCircle size={12} />
            <span>Common Questions</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: '1.1rem', fontFamily: 'var(--font-body)' }}>
            Got questions about how Django ERD Studio integrates with your active project files? We have answers.
          </p>
        </div>

        {/* Accordion Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqData.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                style={{
                  background: 'rgba(17, 24, 39, 0.4)',
                  border: `1px solid ${isOpen ? 'var(--color-border-hover)' : 'var(--color-border)'}`,
                  borderRadius: '12px',
                  overflow: 'hidden',
                  transition: 'border-color 0.25s'
                }}
              >
                {/* Question Click Header */}
                <button
                  onClick={() => toggleFaq(idx)}
                  style={{
                    width: '100%',
                    padding: '1.25rem 1.5rem',
                    background: 'transparent',
                    border: 'none',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    color: '#fff',
                    textAlign: 'left',
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    fontFamily: 'var(--font-display)'
                  }}
                >
                  <span>{faq.question}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: 'flex', color: 'var(--color-muted)' }}
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </button>

                {/* Animated Answer Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div 
                        style={{ 
                          padding: '0 1.5rem 1.5rem 1.5rem', 
                          color: 'var(--color-muted)',
                          fontSize: '0.95rem',
                          lineHeight: 1.6,
                          fontFamily: 'var(--font-body)',
                          borderTop: '1px solid rgba(255,255,255,0.03)',
                          paddingTop: '1rem'
                        }}
                      >
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
