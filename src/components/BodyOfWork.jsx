import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, FolderGit2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import TiltCard from './TiltCard';

export default function BodyOfWork() {
  const { projects, contact } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ marginBottom: '52px' }}>
          <span className="section-badge">03 // SELECTED WORK</span>
          <h2 className="section-title">Projects built, <span className="text-gold">problems explored</span></h2>
          <p className="section-description">A selection of shipped product work, completed analysis, and prototypes. Each project is labelled by its actual stage.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))', gap: '20px' }}>
          {projects.map((project, idx) => (
            <motion.div key={project.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}>
              <TiltCard cursorText="CASE STUDY">
                <article style={{ padding: '26px', height: '100%', display: 'flex', flexDirection: 'column', minHeight: '390px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center', marginBottom: '18px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#E5B869', letterSpacing: '0.05em' }}>{project.category.toUpperCase()}</span>
                    <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', padding: '5px 8px', borderRadius: '5px', background: 'rgba(255,255,255,.06)', color: '#CBD5E1', textAlign: 'right' }}>{project.timeline}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', fontWeight: 800, color: '#FAF9F6', marginBottom: '7px', letterSpacing: '-0.025em' }}>{project.title}</h3>
                  <p style={{ color: '#E2E8F0', fontSize: '0.96rem', fontWeight: 600, lineHeight: 1.45, marginBottom: '12px' }}>{project.subtitle}</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65, marginBottom: '18px' }}>{project.tagline}</p>

                  <div style={{ padding: '13px 14px', borderRadius: '10px', background: 'rgba(11,13,20,.65)', border: '1px solid rgba(255,255,255,.07)', marginBottom: '18px' }}>
                    <span style={{ display: 'block', color: '#E5B869', fontFamily: 'var(--font-mono)', fontSize: '0.66rem', marginBottom: '5px' }}>PROJECT STATUS</span>
                    <span style={{ color: '#E2E8F0', fontSize: '0.83rem', lineHeight: 1.5 }}>{project.metricsPlaceholder.status}</span>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '22px' }}>
                    {project.techStack.slice(0, 5).map((tech) => <span key={tech} style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', padding: '5px 8px', borderRadius: '5px', background: 'rgba(255,255,255,.045)', border: '1px solid rgba(255,255,255,.08)', color: '#94A3B8' }}>{tech}</span>)}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '9px', flexWrap: 'wrap', marginTop: 'auto' }}>
                    <button onClick={() => setSelectedProject(project)} className="btn-studio-primary" style={{ padding: '10px 16px', fontSize: '0.8rem' }} data-cursor="READ">CASE STUDY <ArrowUpRight size={15} /></button>
                    {project.links.demo && <a href={project.links.demo} target="_blank" rel="noreferrer" className="btn-studio-secondary" style={{ padding: '10px 13px', fontSize: '0.8rem' }} data-cursor="LIVE"><ExternalLink size={14} /> LIVE</a>}
                    {project.links.github && <a href={project.links.github} target="_blank" rel="noreferrer" className="btn-studio-secondary" style={{ padding: '10px 13px', fontSize: '0.8rem' }} data-cursor="CODE"><Github size={14} /> CODE</a>}
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <div style={{ marginTop: '28px', display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          <FolderGit2 size={17} color="#E5B869" />
          <span>More experiments and repositories:</span>
          <a href={contact.github} target="_blank" rel="noreferrer" style={{ color: '#E5B869', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>GitHub profile <ArrowUpRight size={14} /></a>
        </div>

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </section>
  );
}
