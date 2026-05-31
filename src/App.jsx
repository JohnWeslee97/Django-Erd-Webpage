import React from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductDemo from './components/ProductDemo';
import Features from './components/Features';
import Showcase from './components/Showcase';
import ExportEngine from './components/ExportEngine';
import Architecture from './components/Architecture';
import Installation from './components/Installation';
import Statistics from './components/Statistics';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const scrollReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 15 }
  }
};

export const App = () => {
  return (
    <div style={{ background: 'var(--color-background)', color: 'var(--color-text)', minHeight: '100vh' }}>
      {/* 1. Header (Sticky navigation) */}
      <Header />

      {/* 2. Hero Section (Typographic header & Interactive Canvas) */}
      <Hero />

      {/* 3. Installation / Developer Setup */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={scrollReveal}
      >
        <Installation />
      </motion.div>

      {/* 4. Product Demo (Interactive Product Studio) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={scrollReveal}
      >
        <ProductDemo />
      </motion.div>

      {/* 5. Features Section (8 card grid) */}
      <Features />

      {/* 6. Showcase (Before / After Split Drag Comparison) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={scrollReveal}
      >
        <Showcase />
      </motion.div>

      {/* 7. Professional HD Export Engine (Interactive Configurator & simulated exporter) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={scrollReveal}
      >
        <ExportEngine />
      </motion.div>

      {/* 8. System Architecture (Horizontal data flow diagram) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={scrollReveal}
      >
        <Architecture />
      </motion.div>

      {/* 9. Statistics Dashboard (Models, relationships tracked counts) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={scrollReveal}
      >
        <Statistics />
      </motion.div>


      {/* 11. FAQ Section (Framer Motion height animated accordions) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={scrollReveal}
      >
        <FAQ />
      </motion.div>

      {/* 12. Footer (Final Call to Action and footer navigation links) */}
      <Footer />
    </div>
  );
};

export default App;
