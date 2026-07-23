import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, TrendingUp, MessageSquareQuote } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function Trajectory() {
  const { trajectory, certifications, testimonials } = portfolioData;

  return (
    <section id="trajectory" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ marginBottom: '64px' }}>
          <span className="section-badge">CHAPTER 05 // TRAJECTORY &amp; PROOF</span>
          <h2 className="section-title">
            Trajectory &amp; <span className="text-gold">Certifications</span>
          </h2>
          <p className="section-description">
            Tracking growth momentum from student explorer to high-impact software engineer.
          </p>
        </div>

        {/* 1. Trajectory Timeline Cards */}
        <div style={{ marginBottom: '80px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '24px'
            }}
          >
            {trajectory.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <TiltCard cursorText="STEP">
                  <div
                    style={{
                      padding: '28px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      minHeight: '210px'
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '12px'
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.25rem',
                            fontWeight: 800,
                            color: '#E5B869'
                          }}
                        >
                          {item.year}
                        </span>
                        <span
                          style={{
                            fontSize: '0.725rem',
                            fontFamily: 'var(--font-mono)',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            background: 'rgba(255, 255, 255, 0.06)',
                            color: '#FAF9F6'
                          }}
                        >
                          {item.stage}
                        </span>
                      </div>

                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.2rem',
                          fontWeight: 700,
                          color: '#FAF9F6',
                          marginBottom: '6px'
                        }}
                      >
                        {item.title}
                      </h3>

                      <p
                        style={{
                          color: 'var(--text-secondary)',
                          fontSize: '0.875rem',
                          lineHeight: 1.55
                        }}
                      >
                        {item.description}
                      </p>
                    </div>

                    <div
                      style={{
                        marginTop: '20px',
                        paddingTop: '14px',
                        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: '#64748B',
                        fontSize: '0.775rem',
                        fontFamily: 'var(--font-mono)'
                      }}
                    >
                      <TrendingUp size={14} color="#E5B869" />
                      <span>EVOLUTION STEP 0{idx + 1}</span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. Verified Industry Certifications */}
        <div style={{ marginBottom: '64px' }}>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              fontWeight: 700,
              color: '#FAF9F6',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <ShieldCheck size={22} color="#E5B869" />
            <span>Verified Industry Certifications</span>
          </h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '24px'
            }}
          >
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <TiltCard cursorText="CERTIFIED">
                  <div style={{ padding: '28px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '16px'
                      }}
                    >
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '10px',
                          background: 'rgba(229, 184, 105, 0.1)',
                          border: '1px solid rgba(229, 184, 105, 0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#E5B869'
                        }}
                      >
                        <Award size={20} />
                      </div>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontFamily: 'var(--font-mono)',
                          color: '#94A3B8',
                          padding: '4px 10px',
                          borderRadius: '4px',
                          background: 'rgba(255, 255, 255, 0.04)'
                        }}
                      >
                        {cert.badge}
                      </span>
                    </div>

                    <h4
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: '#FAF9F6',
                        marginBottom: '4px'
                      }}
                    >
                      {cert.title}
                    </h4>

                    <div
                      style={{
                        fontSize: '0.9rem',
                        color: '#E5B869',
                        fontWeight: 600,
                        marginBottom: '10px'
                      }}
                    >
                      {cert.issuer}
                    </div>

                    <p
                      style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.875rem',
                        lineHeight: 1.5
                      }}
                    >
                      {cert.description}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. Testimonials Placeholder Box */}
        <div>
          <TiltCard cursorText="REVIEWS">
            <div
              style={{
                padding: '32px',
                textAlign: 'center',
                borderStyle: 'dashed',
                borderColor: 'rgba(255, 255, 255, 0.15)'
              }}
            >
              <MessageSquareQuote size={28} color="#E5B869" style={{ margin: '0 auto 12px auto' }} />
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: '#FAF9F6', marginBottom: '8px' }}>
                Testimonials &amp; Endorsements
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '540px', margin: '0 auto' }}>
                {testimonials.placeholderNotice}
              </p>
            </div>
          </TiltCard>
        </div>

      </div>
    </section>
  );
}
