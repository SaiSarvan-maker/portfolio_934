import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, FileText, Send, CheckCircle2, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function ClosingScene() {
  const { contact } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.7 }
      });
    }, 700);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="section-padding" style={{ position: 'relative', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ marginBottom: '64px' }}>
          <span className="section-badge">CLOSING SCENE // CHAPTER 06</span>
          <h2 className="section-title">
            Let's Build Something <span className="text-gold">Meaningful</span>
          </h2>
          <p className="section-description">
            Open for high-impact AI, Data Science, and Full Stack engineering roles, project collaborations, and ambitious builds.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'start'
          }}
        >
          {/* Left Column: Direct Links & Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <TiltCard cursorText="CONNECT">
              <div style={{ padding: '36px' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.4rem',
                    fontWeight: 700,
                    color: '#FAF9F6',
                    marginBottom: '10px'
                  }}
                >
                  Direct Connection
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '28px' }}>
                  Whether you have an opportunity, a technical question, or want to discuss AI product design — reach out directly.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {/* Email Block with Copy */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '14px 16px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(229, 184, 105, 0.1)', color: '#E5B869', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Mail size={18} />
                      </div>
                      <div>
                        <span style={{ fontSize: '0.725rem', color: '#64748B', display: 'block', fontFamily: 'var(--font-mono)' }}>EMAIL ADDRESS</span>
                        <a href={`mailto:${contact.email}`} style={{ fontSize: '0.925rem', fontWeight: 600, color: '#FAF9F6', textDecoration: 'none' }}>
                          {contact.email}
                        </a>
                      </div>
                    </div>

                    <button
                      onClick={handleCopyEmail}
                      data-cursor="COPY"
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: copiedEmail ? '#E5B869' : '#94A3B8',
                        cursor: 'pointer',
                        padding: '6px'
                      }}
                    >
                      {copiedEmail ? <Check size={18} /> : <Copy size={18} />}
                    </button>
                  </div>

                  {/* Phone Block */}
                  <a
                    href={`tel:${contact.phone}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      color: '#FAF9F6',
                      textDecoration: 'none',
                      padding: '14px 16px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}
                    data-cursor="CALL"
                  >
                    <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(229, 184, 105, 0.1)', color: '#E5B869', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Phone size={18} />
                    </div>
                    <div>
                      <span style={{ fontSize: '0.725rem', color: '#64748B', display: 'block', fontFamily: 'var(--font-mono)' }}>PHONE CONNECTION</span>
                      <span style={{ fontSize: '0.925rem', fontWeight: 600 }}>{contact.phone}</span>
                    </div>
                  </a>

                  {/* Social Buttons */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '8px' }}>
                    <a
                      href={contact.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-studio-secondary"
                      style={{ padding: '12px', fontSize: '0.85rem', width: '100%' }}
                      data-cursor="LINKEDIN"
                    >
                      <Linkedin size={16} />
                      <span>LinkedIn</span>
                    </a>

                    <a
                      href={contact.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-studio-secondary"
                      style={{ padding: '12px', fontSize: '0.85rem', width: '100%' }}
                      data-cursor="GITHUB"
                    >
                      <Github size={16} />
                      <span>GitHub</span>
                    </a>
                  </div>

                  {/* Resume Space */}
                  <button
                    onClick={() => alert("Resume Space Placeholder: Resume will be linked here shortly!")}
                    className="btn-studio-secondary"
                    style={{
                      padding: '12px',
                      fontSize: '0.85rem',
                      width: '100%',
                      borderColor: 'rgba(229, 184, 105, 0.3)',
                      color: '#E5B869'
                    }}
                    data-cursor="RESUME"
                  >
                    <FileText size={16} />
                    <span>Resume (Available Space)</span>
                  </button>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <TiltCard cursorText="FORM">
              <div style={{ padding: '36px' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.4rem',
                    fontWeight: 700,
                    color: '#FAF9F6',
                    marginBottom: '20px'
                  }}
                >
                  Send Message
                </h3>

                {submitted ? (
                  <div
                    style={{
                      padding: '32px',
                      background: 'rgba(229, 184, 105, 0.08)',
                      border: '1px solid rgba(229, 184, 105, 0.3)',
                      borderRadius: '14px',
                      textAlign: 'center'
                    }}
                  >
                    <CheckCircle2 size={40} color="#E5B869" style={{ margin: '0 auto 12px auto' }} />
                    <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#FAF9F6', marginBottom: '8px' }}>
                      Transmission Received!
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      Thank you for reaching out. I will review your message and reply promptly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-studio-secondary"
                      style={{ marginTop: '20px', fontSize: '0.85rem' }}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.775rem', fontFamily: 'var(--font-mono)', color: '#64748B', marginBottom: '6px' }}>
                        YOUR NAME
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your name"
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          borderRadius: '8px',
                          background: 'rgba(11, 13, 20, 0.7)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          color: '#FAF9F6',
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.95rem',
                          outline: 'none'
                        }}
                        onFocus={(e) => (e.target.style.borderColor = '#E5B869')}
                        onBlur={(e) => (e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)')}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.775rem', fontFamily: 'var(--font-mono)', color: '#64748B', marginBottom: '6px' }}>
                        YOUR EMAIL
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@example.com"
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          borderRadius: '8px',
                          background: 'rgba(11, 13, 20, 0.7)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          color: '#FAF9F6',
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.95rem',
                          outline: 'none'
                        }}
                        onFocus={(e) => (e.target.style.borderColor = '#E5B869')}
                        onBlur={(e) => (e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)')}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.775rem', fontFamily: 'var(--font-mono)', color: '#64748B', marginBottom: '6px' }}>
                        MESSAGE
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe your project or opportunity..."
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          borderRadius: '8px',
                          background: 'rgba(11, 13, 20, 0.7)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          color: '#FAF9F6',
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.95rem',
                          outline: 'none',
                          resize: 'vertical'
                        }}
                        onFocus={(e) => (e.target.style.borderColor = '#E5B869')}
                        onBlur={(e) => (e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)')}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-studio-primary"
                      style={{ width: '100%', marginTop: '6px' }}
                      data-cursor="SEND"
                    >
                      {loading ? (
                        <span>Transmitting...</span>
                      ) : (
                        <>
                          <span>Transmit Message</span>
                          <Send size={16} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Footer */}
        <footer
          style={{
            marginTop: '100px',
            paddingTop: '32px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <span style={{ fontSize: '0.875rem', color: '#64748B' }}>
            &copy; {new Date().getFullYear()} Ch Sai Sarvan. Engineered with curiosity &amp; technology.
          </span>

          <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: '#E5B869' }}>
            LUXURY STUDIO EDITION // 2026
          </span>
        </footer>

      </div>
    </section>
  );
}
