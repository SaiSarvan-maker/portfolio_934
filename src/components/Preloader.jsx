import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        return prev + 5;
      });
    }, 35);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.77, 0, 0.175, 1] } }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: '#0B0D14',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '40px',
        fontFamily: "'Outfit', sans-serif"
      }}
    >
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.85rem', color: '#E5B869', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>
          CH SAI SARVAN
        </span>
        <span style={{ fontSize: '0.8rem', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
          EDITION 2026
        </span>
      </div>

      {/* Center Title */}
      <div style={{ textAlign: 'center' }}>
        <h1
          style={{
            fontSize: 'clamp(2.2rem, 6vw, 4.8rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            color: '#FAF9F6',
            marginBottom: '14px'
          }}
        >
          CREATIVE <span style={{ color: '#E5B869' }}>ENGINEER</span>
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', color: '#94A3B8', fontSize: '1.1rem' }}>
          AI &amp; Data Science Engineering Portfolio
        </p>
      </div>

      {/* Bottom Progress Counter */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <span style={{ fontSize: '0.8rem', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
          INITIALIZING EXPERIENCES
        </span>
        <span
          style={{
            fontSize: 'clamp(2.8rem, 6vw, 5rem)',
            fontWeight: 800,
            lineHeight: 0.9,
            color: '#E5B869'
          }}
        >
          {progress}%
        </span>
      </div>
    </motion.div>
  );
}
