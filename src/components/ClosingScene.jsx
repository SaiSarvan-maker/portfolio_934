import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, FileText, Send, Copy, Check, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function ClosingScene() {
  const { contact, identity } = portfolioData;
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Portfolio enquiry', message: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const body = `Hello Sarvan,\n\n${formData.message}\n\nFrom: ${formData.name}\nReply email: ${formData.email}`;
    const subject = formData.subject.trim() || 'Portfolio enquiry';
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const fieldStyle = {
    width: '100%', padding: '12px 14px', borderRadius: '9px', background: 'rgba(11, 13, 20, 0.72)',
    border: '1px solid rgba(255, 255, 255, 0.12)', color: '#FAF9F6', fontFamily: 'var(--font-body)',
    fontSize: '0.94rem', outline: 'none'
  };

  return (
    <section id="contact" className="section-padding" style={{ position: 'relative', borderTop: '1px solid rgba(255,255,255,.06)' }}>
      <div className="container">
        <div style={{ marginBottom: '52px' }}>
          <span className="section-badge">05 // CONTACT</span>
          <h2 className="section-title">Have a problem <span className="text-gold">worth building for?</span></h2>
          <p className="section-description">I’m open to software engineering, AI, and data internships, as well as thoughtful project collaborations. If my work is relevant to your team, I’d be glad to talk.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '24px', alignItems: 'stretch' }}>
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
            <TiltCard cursorText="CONNECT">
              <div style={{ padding: '30px', height: '100%' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: '#FAF9F6', marginBottom: '8px' }}>Direct connection</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '24px' }}>The quickest way to reach me about an internship or project is by email.</p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '14px', borderRadius: '11px', background: 'rgba(255,255,255,.035)', border: '1px solid rgba(255,255,255,.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                    <Mail size={19} color="#E5B869" />
                    <div style={{ minWidth: 0 }}><span style={{ display: 'block', color: '#64748B', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', marginBottom: '4px' }}>EMAIL</span><a href={`mailto:${contact.email}`} style={{ color: '#FAF9F6', textDecoration: 'none', fontSize: '0.88rem', overflowWrap: 'anywhere' }}>{contact.email}</a></div>
                  </div>
                  <button onClick={handleCopyEmail} aria-label="Copy email address" style={{ background: 'transparent', border: 0, color: copiedEmail ? '#22C55E' : '#94A3B8', cursor: 'pointer', padding: '7px' }}>{copiedEmail ? <Check size={18} /> : <Copy size={18} />}</button>
                </div>

                <a href={`tel:${contact.phone}`} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '12px', padding: '14px', borderRadius: '11px', background: 'rgba(255,255,255,.035)', border: '1px solid rgba(255,255,255,.08)', color: '#FAF9F6', textDecoration: 'none' }}>
                  <Phone size={18} color="#E5B869" /><div><span style={{ display: 'block', color: '#64748B', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', marginBottom: '4px' }}>PHONE</span><span style={{ fontSize: '0.9rem' }}>{contact.phone}</span></div>
                </a>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '18px' }}>
                  <a href={contact.linkedin} target="_blank" rel="noreferrer" className="btn-studio-secondary" style={{ padding: '12px', fontSize: '0.82rem' }}><Linkedin size={16} /> LinkedIn</a>
                  <a href={contact.github} target="_blank" rel="noreferrer" className="btn-studio-secondary" style={{ padding: '12px', fontSize: '0.82rem' }}><Github size={16} /> GitHub</a>
                </div>

                <a href={contact.resumeUrl || `mailto:${contact.email}?subject=${encodeURIComponent('Request for resume - ' + identity.name)}`} target={contact.resumeUrl ? '_blank' : undefined} rel={contact.resumeUrl ? 'noreferrer' : undefined} className="btn-studio-secondary" style={{ width: '100%', marginTop: '10px', padding: '12px', fontSize: '0.84rem', borderColor: 'rgba(229,184,105,.28)', color: '#E5B869' }}>
                  <FileText size={16} /> {contact.resumeUrl ? 'View resume PDF' : 'Request resume'} <ArrowUpRight size={14} />
                </a>
              </div>
            </TiltCard>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
            <TiltCard cursorText="EMAIL">
              <div style={{ padding: '30px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: '#FAF9F6', marginBottom: '8px' }}>Send an enquiry</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '20px' }}>This form opens your email application with the message filled in. It does not submit data to a server.</p>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <label style={{ color: '#94A3B8', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>YOUR NAME<input required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Your name" style={{ ...fieldStyle, display: 'block', marginTop: '6px' }} /></label>
                  <label style={{ color: '#94A3B8', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>YOUR EMAIL<input required type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="you@example.com" style={{ ...fieldStyle, display: 'block', marginTop: '6px' }} /></label>
                  <label style={{ color: '#94A3B8', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>SUBJECT<input value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} style={{ ...fieldStyle, display: 'block', marginTop: '6px' }} /></label>
                  <label style={{ color: '#94A3B8', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>MESSAGE<textarea required rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Tell me a little about the opportunity..." style={{ ...fieldStyle, display: 'block', marginTop: '6px', resize: 'vertical' }} /></label>
                  <button type="submit" className="btn-studio-primary" style={{ width: '100%', marginTop: '4px' }}><span>OPEN EMAIL DRAFT</span><Send size={16} /></button>
                </form>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        <footer style={{ marginTop: '78px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ color: '#64748B', fontSize: '0.82rem' }}>© {new Date().getFullYear()} {identity.name}</span>
          <span style={{ color: '#E5B869', fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>BUILT WITH CURIOSITY · SHIPPED WITH CARE</span>
        </footer>
      </div>
    </section>
  );
}
