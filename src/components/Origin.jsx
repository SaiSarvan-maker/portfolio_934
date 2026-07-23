import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function Origin() {
  const { identity } = portfolioData;

  const steps = [
    {
      num: "01",
      title: "Zero Point & The Spark",
      text: "Entered university knowing almost nothing about programming, but possessing an unyielding commitment to rewrite my future and support my family."
    },
    {
      num: "02",
      title: "Self-Taught Velocity",
      text: "Replaced passive classroom learning with relentless self-education — leveraging open-source documentation and AI workflow tools to compress learning timelines."
    },
    {
      num: "03",
      title: "Building Over Theory",
      text: "Instead of staying trapped in theoretical concepts, I immediately started building real products — crafting AI tutors, financial tools, and voice assistants."
    },
    {
      num: "04",
      title: "High-Impact Purpose",
      text: "Continuously evolving as an AI & Data Science Engineer, focused on transforming raw curiosity into production-ready digital products."
    }
  ];

  return (
    <section id="origin" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ marginBottom: '64px' }}>
          <span className="section-badge">CHAPTER 02 // ORIGIN ARCHITECTURE</span>
          <h2 className="section-title">
            The Arc of <span className="text-gold">Transformation</span>
          </h2>
          <p className="section-description">
            How curiosity, artificial intelligence, and unyielding self-discipline forged an engineer out of a beginner.
          </p>
        </div>

        {/* Narrative Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'start'
          }}
        >
          {/* Left Text Block */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <TiltCard cursorText="STORY">
              <div style={{ padding: '36px' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: '#FAF9F6',
                    marginBottom: '20px'
                  }}
                >
                  Behind the Code
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {identity.longStory.map((paragraph, index) => (
                    <p
                      key={index}
                      style={{
                        color: 'var(--text-secondary)',
                        lineHeight: 1.7,
                        fontSize: '1rem'
                      }}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Stage Milestone Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <TiltCard cursorText="STAGE">
                  <div
                    style={{
                      padding: '24px',
                      display: 'flex',
                      gap: '20px',
                      alignItems: 'flex-start'
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '2rem',
                        fontWeight: 800,
                        color: '#E5B869',
                        lineHeight: 1
                      }}
                    >
                      {step.num}
                    </span>

                    <div>
                      <h4
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.15rem',
                          fontWeight: 700,
                          color: '#FAF9F6',
                          marginBottom: '6px'
                        }}
                      >
                        {step.title}
                      </h4>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                        {step.text}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
