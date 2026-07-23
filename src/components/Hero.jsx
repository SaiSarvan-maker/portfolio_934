import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function Hero() {
  const { identity } = portfolioData;

  const marqueeItems = [
    "FULL STACK WEB DEVELOPMENT",
    "DATA SCIENCE & ANALYTICS",
    "AI PRODUCT ARCHITECTURE",
    "C++ & PYTHON FOUNDATIONS",
    "REACT & VITE ECOSYSTEM",
    "AGENTIC AI WORKFLOWS"
  ];

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        paddingTop: '150px',
        paddingBottom: '60px'
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '980px' }}>
          
          {/* Top Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-badge">
              <Sparkles size={14} color="#E5B869" />
              <span>CH SAI SARVAN // PORTFOLIO</span>
            </span>
          </motion.div>

          {/* Main Hero Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5.5vw, 4.8rem)',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#FAF9F6',
              marginTop: '16px',
              marginBottom: '24px'
            }}
          >
            Curiosity Transformed Into{' '}
            <span className="text-gold">Digital Products &amp; AI.</span>
          </motion.h1>

          {/* Positioning Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              maxWidth: '760px',
              marginBottom: '40px'
            }}
          >
            {identity.positioning}
          </motion.p>

          {/* Call to Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
              flexWrap: 'wrap',
              marginBottom: '72px'
            }}
          >
            <a href="#projects" className="btn-studio-primary" data-cursor="EXPLORE">
              <span>EXPLORE WORK</span>
              <ArrowDownRight size={18} />
            </a>

            <a href="#origin" className="btn-studio-secondary" data-cursor="STORY">
              <span>READ THE STORY</span>
            </a>
          </motion.div>

          {/* Bento Telemetry Cards wrapped in 3D Tilt */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px'
            }}
          >
            <TiltCard cursorText="SPEC">
              <div style={{ padding: '24px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#E5B869', textTransform: 'uppercase' }}>
                  SPEC // FOCUS
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: '#FAF9F6', marginTop: '8px' }}>
                  AI &amp; Data Science
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>Parul University (2025–Present)</p>
              </div>
            </TiltCard>

            <TiltCard cursorText="SHIPPED">
              <div style={{ padding: '24px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#E5B869', textTransform: 'uppercase' }}>
                  PRODUCTS // SHIPPED
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: '#FAF9F6', marginTop: '8px' }}>
                  START PACK, FinWing, Jarvis
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>Autonomous AI Applications</p>
              </div>
            </TiltCard>

            <TiltCard cursorText="PROOFS">
              <div style={{ padding: '24px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#E5B869', textTransform: 'uppercase' }}>
                  CERTIFIED // INDUSTRY
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: '#FAF9F6', marginTop: '8px' }}>
                  Red Hat &amp; Full Stack
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>freeCodeCamp &amp; EthnoTech</p>
              </div>
            </TiltCard>
          </motion.div>

        </div>
      </div>

      {/* Infinite Marquee Ticker */}
      <div style={{ marginTop: '72px' }}>
        <div className="marquee-container">
          <div className="marquee-content">
            {marqueeItems.concat(marqueeItems).map((item, idx) => (
              <div key={idx} className="marquee-item">
                <span>{item}</span>
                <span className="highlight">//</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
