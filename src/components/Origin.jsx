import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function Origin() {
  const { identity } = portfolioData;
  const steps = [
    { num: '01', title: 'Learn the foundations', text: 'Build a solid base in programming, computer science, mathematics, and data thinking through university and independent study.' },
    { num: '02', title: 'Build to understand', text: 'Turn concepts into working applications, APIs, mobile prototypes, and practical data workflows instead of stopping at tutorials.' },
    { num: '03', title: 'Test, ship, improve', text: 'Work through integration tests, deployment, release packaging, data validation, and feedback from real product use.' },
    { num: '04', title: 'Keep moving toward AI systems', text: 'Deepen Python and data science foundations while exploring LLM integration, voice interfaces, and agentic workflows.' }
  ];

  return (
    <section id="origin" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ marginBottom: '56px' }}>
          <span className="section-badge">01 // BACKGROUND</span>
          <h2 className="section-title">A builder’s <span className="text-gold">learning journey</span></h2>
          <p className="section-description">I learn by taking ideas apart, building them, testing what works, and improving the result.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '32px', alignItems: 'start' }}>
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <TiltCard cursorText="ABOUT">
              <div style={{ padding: '32px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, color: '#FAF9F6', marginBottom: '18px' }}>A little about me</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {identity.longStory.map((paragraph, index) => <p key={index} style={{ color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.98rem' }}>{paragraph}</p>)}
                </div>
                <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,.08)' }}>
                  <span style={{ display: 'block', color: '#E5B869', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', marginBottom: '7px' }}>EDUCATION</span>
                  <strong style={{ color: '#FAF9F6' }}>{identity.education.degree}</strong>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>{identity.education.branch} · {identity.education.institution} · {identity.education.status}</p>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {steps.map((step, idx) => (
              <motion.div key={step.num} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.08 }}>
                <TiltCard cursorText="MILESTONE">
                  <div style={{ padding: '23px 26px', display: 'flex', gap: '18px', alignItems: 'flex-start' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: '#E5B869', paddingTop: '3px' }}>{step.num}</span>
                    <div><h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: '#FAF9F6', marginBottom: '6px' }}>{step.title}</h4><p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{step.text}</p></div>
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
