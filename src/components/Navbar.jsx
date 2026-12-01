import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const { identity, contact } = portfolioData;
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#origin' },
    { name: 'Skills', href: '#capabilities' },
    { name: 'Projects', href: '#projects' },
    { name: 'Journey', href: '#trajectory' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: scrolled ? '16px 0' : '26px 0',
        transition: 'padding 0.3s ease'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 28px',
            borderRadius: '9999px',
            background: scrolled ? 'rgba(19, 23, 34, 0.9)' : 'rgba(19, 23, 34, 0.5)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: scrolled ? '1px solid rgba(229, 184, 105, 0.25)' : '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow: scrolled ? '0 10px 30px rgba(0, 0, 0, 0.5)' : 'none',
            transition: 'all 0.3s ease'
          }}
        >
          {/* Logo Mark */}
          <a
            href="#hero"
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            data-cursor="HOME"
          >
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.2rem',
                color: '#FAF9F6',
                letterSpacing: '-0.02em'
              }}
            >
              SARVAN CHALLA
            </span>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#E5B869' }} />
          </a>

          {/* Desktop Nav Links */}
          <nav style={{ display: 'none', alignItems: 'center', gap: '32px' }} className="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                style={{
                  color: '#94A3B8',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '0.01em',
                  transition: 'color 0.2s ease'
                }}
                data-cursor="GO"
                onMouseEnter={(e) => (e.target.style.color = '#E5B869')}
                onMouseLeave={(e) => (e.target.style.color = '#94A3B8')}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Status & Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Status Dot */}
            <div
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '9999px',
                background: 'rgba(229, 184, 105, 0.08)',
                border: '1px solid rgba(229, 184, 105, 0.25)',
                fontSize: '0.75rem',
                color: '#E5B869',
                fontFamily: 'var(--font-mono)',
                fontWeight: 500
              }}
              className="desktop-status"
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#E5B869' }} />
              <span>OPEN TO INTERNSHIPS</span>
            </div>

            {/* Resume Button Space */}
            <a
              href={contact.resumeUrl || `mailto:${contact.email}?subject=${encodeURIComponent('Request for resume - ' + identity.name)}`}
              target={contact.resumeUrl ? '_blank' : undefined}
              rel={contact.resumeUrl ? 'noreferrer' : undefined}
              data-cursor="RESUME"
              aria-label={contact.resumeUrl ? 'Open resume PDF in a new tab' : 'Request resume by email'}
              className="nav-resume-link"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 18px',
                borderRadius: '9999px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#FAF9F6',
                fontSize: '0.85rem',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                cursor: 'pointer',
                textDecoration: 'none',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#E5B869';
                e.currentTarget.style.color = '#E5B869';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                e.currentTarget.style.color = '#FAF9F6';
              }}
            >
              <FileText size={14} />
              <span className="nav-resume-label">{contact.resumeUrl ? 'VIEW RESUME' : 'REQUEST RESUME'}</span>
            </a>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#FAF9F6',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex'
              }}
              className="mobile-toggle"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                marginTop: '12px',
                padding: '24px',
                borderRadius: '20px',
                background: 'rgba(19, 23, 34, 0.96)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(229, 184, 105, 0.25)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    color: '#FAF9F6',
                    textDecoration: 'none',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-display)'
                  }}
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .nav-resume-link { padding: 9px !important; }
          .nav-resume-label { display: none; }
        }
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .desktop-status { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </motion.header>
  );
}
