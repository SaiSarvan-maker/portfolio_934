import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, HelpCircle, Lightbulb, Wrench, Trophy, GraduationCap } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '12px',
          background: 'rgba(11, 13, 20, 0.9)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)'
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="studio-card"
          style={{
            maxWidth: '840px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: 'clamp(18px, 4vw, 36px)',
            position: 'relative',
            background: '#131722',
            borderColor: 'rgba(229, 184, 105, 0.3)'
          }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#FAF9F6',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            data-cursor="CLOSE"
          >
            <X size={18} />
          </button>

          {/* Modal Header */}
          <div style={{ marginBottom: '32px' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: '#E5B869',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              {project.category} // {project.timeline}
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.55rem, 5vw, 2.2rem)',
                fontWeight: 800,
                color: '#FAF9F6',
                marginTop: '6px',
                marginBottom: '6px',
                letterSpacing: '-0.02em'
              }}
            >
              {project.title}
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
              {project.subtitle}
            </p>
          </div>

          {/* Case Study Chapters */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* 1. Problem */}
            <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '20px', borderRadius: '12px', borderLeft: '4px solid #FF5F56' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#FF5F56', fontWeight: 700, marginBottom: '6px', fontFamily: 'var(--font-display)' }}>
                <HelpCircle size={17} />
                <span>CHAPTER 1: THE PROBLEM</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{project.problem}</p>
            </div>

            {/* 2. Thinking */}
            <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '20px', borderRadius: '12px', borderLeft: '4px solid #E5B869' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#E5B869', fontWeight: 700, marginBottom: '6px', fontFamily: 'var(--font-display)' }}>
                <Lightbulb size={17} />
                <span>CHAPTER 2: PRODUCT THINKING</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{project.thinking}</p>
            </div>

            {/* 3. Building */}
            <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '20px', borderRadius: '12px', borderLeft: '4px solid #6366F1' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#6366F1', fontWeight: 700, marginBottom: '6px', fontFamily: 'var(--font-display)' }}>
                <Wrench size={17} />
                <span>CHAPTER 3: BUILDING & ARCHITECTURE</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{project.building}</p>
            </div>

            {/* 4. Outcome */}
            <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '20px', borderRadius: '12px', borderLeft: '4px solid #27C93F' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#27C93F', fontWeight: 700, marginBottom: '6px', fontFamily: 'var(--font-display)' }}>
                <Trophy size={17} />
                <span>CHAPTER 4: OUTCOME</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{project.outcome}</p>
            </div>

            {/* 5. Learning */}
            <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '20px', borderRadius: '12px', borderLeft: '4px solid #F5D38B' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#F5D38B', fontWeight: 700, marginBottom: '6px', fontFamily: 'var(--font-display)' }}>
                <GraduationCap size={17} />
                <span>CHAPTER 5: ENGINEERING LEARNING</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{project.learning}</p>
            </div>
          </div>

          {/* Tech Stack */}
          <div style={{ marginTop: '28px' }}>
            <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#64748B', marginBottom: '10px', textTransform: 'uppercase' }}>
              TECHNOLOGY STACK
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '6px',
                    background: 'rgba(229, 184, 105, 0.08)',
                    border: '1px solid rgba(229, 184, 105, 0.2)',
                    color: '#E5B869',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem'
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Modal Actions */}
          <div
            style={{
              marginTop: '32px',
              paddingTop: '20px',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px'
            }}
          >
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noreferrer" className="btn-studio-secondary" style={{ padding: '10px 20px', fontSize: '0.85rem' }} data-cursor="GITHUB">
                  <Github size={16} /><span>GITHUB REPOSITORY</span>
                </a>
              )}
              {project.links.demo && (
                <a href={project.links.demo} target="_blank" rel="noreferrer" className="btn-studio-secondary" style={{ padding: '10px 20px', fontSize: '0.85rem' }} data-cursor="LIVE">
                  <span>OPEN LIVE PROJECT</span>
                </a>
              )}
            </div>

            <button onClick={onClose} className="btn-studio-primary" style={{ padding: '10px 24px', fontSize: '0.85rem' }}>
              <span>CLOSE CASE STUDY</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
