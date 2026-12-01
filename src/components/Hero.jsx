import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function Hero() {
  const { identity, contact, proofPoints } = portfolioData;
  const marqueeItems = [
    'FULL-STACK PRODUCT DEVELOPMENT',
    'PYTHON & DATA ANALYTICS',
    'REACT & TYPESCRIPT',
    'POSTGRESQL & API ENGINEERING',
    'APPLIED AI & LLM WORKFLOWS',
    'MOBILE APP PROTOTYPING'
  ];

  return (
    <section id="hero" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', paddingTop: '150px', paddingBottom: '48px' }}>
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '1040px' }}>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-badge"><Sparkles size={14} color="#E5B869" /><span>{identity.statusBadge}</span></span>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.08 }} style={{ color: '#94A3B8', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '20px' }}>
            {identity.title}
          </motion.p>

          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.7rem, 7vw, 6.1rem)', fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.055em', color: '#FAF9F6', marginTop: '16px', marginBottom: '24px', maxWidth: '1000px' }}>
            Building useful software. <span className="text-gold">Exploring intelligent systems.</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.28 }} style={{ fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)', color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: '790px', marginBottom: '34px' }}>
            I’m <strong style={{ color: '#FAF9F6' }}>{identity.name}</strong> — {identity.positioning}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '30px' }}>
            <a href="#projects" className="btn-studio-primary" data-cursor="EXPLORE"><span>VIEW SELECTED WORK</span><ArrowDownRight size={18} /></a>
            <a href={`mailto:${contact.email}?subject=${encodeURIComponent('Internship opportunity')}`} className="btn-studio-secondary" data-cursor="CONTACT"><Mail size={16} /><span>CONTACT ME</span></a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="btn-studio-secondary" aria-label="GitHub" data-cursor="GITHUB"><Github size={17} /></a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="btn-studio-secondary" aria-label="LinkedIn" data-cursor="LINKEDIN"><Linkedin size={17} /></a>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.52 }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px', maxWidth: '920px' }}>
            {proofPoints.map((point) => (
              <TiltCard key={point.label} cursorText="PROOF">
                <div style={{ padding: '22px 24px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#E5B869', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{point.detail}</span>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.35rem, 2.5vw, 1.8rem)', fontWeight: 800, color: '#FAF9F6', marginTop: '8px' }}>{point.value}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '3px' }}>{point.label}</p>
                </div>
              </TiltCard>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} style={{ marginTop: '30px', display: 'flex', alignItems: 'center', gap: '10px', color: '#94A3B8', fontSize: '0.88rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22C55E', boxShadow: '0 0 12px rgba(34,197,94,.5)' }} />
            <span>Based in {identity.location} · {identity.education.status} at {identity.education.institution}</span>
            <a href="#origin" style={{ color: '#E5B869', display: 'inline-flex', alignItems: 'center', gap: '4px', marginLeft: '4px', textDecoration: 'none' }}>More about me <ArrowUpRight size={14} /></a>
          </motion.div>
        </div>
      </div>

      <div style={{ marginTop: '58px' }}>
        <div className="marquee-container"><div className="marquee-content">{marqueeItems.concat(marqueeItems).map((item, idx) => <div key={idx} className="marquee-item"><span>{item}</span><span className="highlight">//</span></div>)}</div></div>
      </div>
    </section>
  );
}
