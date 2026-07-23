import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import TiltCard from './TiltCard';

export default function BodyOfWork() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ marginBottom: '64px' }}>
          <span className="section-badge">CHAPTER 04 // BODY OF WORK</span>
          <h2 className="section-title">
            Independent <span className="text-gold">Product Chapters</span>
          </h2>
          <p className="section-description">
            Structured case studies showcasing real engineering solutions: Problem → Thinking → Building → Outcome → Learning.
          </p>
        </div>

        {/* Projects List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            >
              <TiltCard cursorText="CASE STUDY">
                <div style={{ padding: '36px' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                      gap: '36px',
                      alignItems: 'center'
                    }}
                  >
                    {/* Left Column */}
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#E5B869', letterSpacing: '0.05em' }}>
                          0{idx + 1} // {project.category}
                        </span>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            fontFamily: 'var(--font-mono)',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            background: 'rgba(255, 255, 255, 0.06)',
                            color: '#FAF9F6'
                          }}
                        >
                          {project.role}
                        </span>
                      </div>

                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '2rem',
                          fontWeight: 800,
                          color: '#FAF9F6',
                          marginBottom: '6px',
                          letterSpacing: '-0.02em'
                        }}
                      >
                        {project.title}
                      </h3>

                      <p
                        style={{
                          fontSize: '1.05rem',
                          color: '#FAF9F6',
                          marginBottom: '14px',
                          fontWeight: 600
                        }}
                      >
                        {project.subtitle}
                      </p>

                      <p
                        style={{
                          color: 'var(--text-secondary)',
                          fontSize: '0.95rem',
                          lineHeight: 1.6,
                          marginBottom: '24px'
                        }}
                      >
                        {project.tagline}
                      </p>

                      {/* Tech Chips */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            style={{
                              fontSize: '0.75rem',
                              fontFamily: 'var(--font-mono)',
                              padding: '4px 10px',
                              borderRadius: '6px',
                              background: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid rgba(255, 255, 255, 0.1)',
                              color: '#94A3B8'
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="btn-studio-primary"
                          style={{ padding: '12px 24px', fontSize: '0.875rem' }}
                          data-cursor="READ"
                        >
                          <span>READ CASE STUDY</span>
                          <ArrowUpRight size={16} />
                        </button>

                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-studio-secondary"
                          style={{ padding: '12px 20px', fontSize: '0.875rem' }}
                          data-cursor="CODE"
                        >
                          <Github size={16} />
                          <span>CODE</span>
                        </a>
                      </div>
                    </div>

                    {/* Right Metrics Box */}
                    <div
                      style={{
                        background: 'rgba(11, 13, 20, 0.7)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '16px',
                        padding: '24px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '10px' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#64748B' }}>
                          TELEMETRY // HIGHLIGHTS
                        </span>
                        <Cpu size={16} color="#E5B869" />
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div>
                          <span style={{ fontSize: '0.775rem', color: '#64748B', display: 'block', marginBottom: '2px' }}>PROBLEM SCOPE</span>
                          <span style={{ fontSize: '0.9rem', color: '#FAF9F6', lineHeight: 1.4 }}>
                            {project.problem.substring(0, 110)}...
                          </span>
                        </div>

                        <div>
                          <span style={{ fontSize: '0.775rem', color: '#64748B', display: 'block', marginBottom: '2px' }}>PRODUCT STAGE</span>
                          <span style={{ fontSize: '0.9rem', color: '#E5B869', fontWeight: 700 }}>
                            {project.metricsPlaceholder.stage}
                          </span>
                        </div>

                        <div>
                          <span style={{ fontSize: '0.775rem', color: '#64748B', display: 'block', marginBottom: '4px' }}>KEY MODULES</span>
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {project.metricsPlaceholder.keyFeatures.map((feat) => (
                              <span key={feat} style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: '#FAF9F6', background: 'rgba(255, 255, 255, 0.08)', padding: '2px 6px', borderRadius: '4px' }}>
                                {feat}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Modal Drawer */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </section>
  );
}
