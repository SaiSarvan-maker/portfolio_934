import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Brain, Database, Layers, Wrench, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function Capabilities() {
  const { skills } = portfolioData;
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Capabilities', icon: Layers },
    { id: 'programming', label: 'Programming', icon: Code2 },
    { id: 'development', label: 'Development', icon: Wrench },
    { id: 'dataScience', label: 'Data Science & Analytics', icon: Database },
    { id: 'aiSkills', label: 'AI & LLM Workflows', icon: Brain },
  ];

  const getFilteredSkills = () => {
    let result = [];
    if (activeTab === 'all' || activeTab === 'programming') {
      result.push(...skills.programming.map(s => ({ ...s, cat: 'Programming', catId: 'programming' })));
    }
    if (activeTab === 'all' || activeTab === 'development') {
      result.push(...skills.development.map(s => ({ ...s, cat: 'Full-Stack Development', catId: 'development' })));
    }
    if (activeTab === 'all' || activeTab === 'dataScience') {
      result.push(...skills.dataScience.map(s => ({ ...s, cat: 'Data Science & Analytics', catId: 'dataScience' })));
    }
    if (activeTab === 'all' || activeTab === 'aiSkills') {
      result.push(...skills.aiSkills.map(s => ({ ...s, cat: 'AI & LLM Workflows', catId: 'aiSkills' })));
    }
    return result;
  };

  return (
    <section id="capabilities" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ marginBottom: '48px' }}>
          <span className="section-badge">02 // TECHNICAL TOOLKIT</span>
          <h2 className="section-title">
            Tools I use to <span className="text-gold">build and analyse</span>
          </h2>
          <p className="section-description">
            A practical mix of programming, full-stack development, data analysis, and applied AI experimentation. I distinguish hands-on work from areas I am actively learning.
          </p>
        </div>

        {/* Studio Filter Pills */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            marginBottom: '48px'
          }}
        >
          {categories.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                data-cursor="FILTER"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  borderRadius: '9999px',
                  background: isActive ? 'linear-gradient(135deg, #F5D38B 0%, #E5B869 100%)' : 'rgba(255, 255, 255, 0.04)',
                  border: isActive ? 'none' : '1px solid var(--border-dark)',
                  color: isActive ? '#0B0D14' : '#FAF9F6',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease'
                }}
              >
                <IconComponent size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Bento Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px'
          }}
        >
          <AnimatePresence>
            {getFilteredSkills().map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <TiltCard cursorText="SKILL">
                  <div
                    style={{
                      padding: '24px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      minHeight: '190px'
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          color: '#E5B869',
                          letterSpacing: '0.05em',
                          display: 'block',
                          marginBottom: '10px'
                        }}
                      >
                        {skill.cat}
                      </span>

                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.3rem',
                          fontWeight: 700,
                          color: '#FAF9F6',
                          marginBottom: '6px'
                        }}
                      >
                        {skill.name}
                      </h3>

                      <p
                        style={{
                          color: 'var(--text-secondary)',
                          fontSize: '0.875rem',
                          lineHeight: 1.5,
                          marginBottom: '16px'
                        }}
                      >
                        {skill.level}
                      </p>
                    </div>

                    {/* Sub Tags */}
                    {skill.tags && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {skill.tags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              fontSize: '0.725rem',
                              fontFamily: 'var(--font-mono)',
                              padding: '4px 8px',
                              borderRadius: '6px',
                              background: 'rgba(255, 255, 255, 0.05)',
                              border: '1px solid rgba(255, 255, 255, 0.08)',
                              color: '#94A3B8'
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Primary Stack Banner */}
        <div style={{ marginTop: '48px' }}>
          <TiltCard cursorText="STACK">
            <div
              style={{
                padding: '28px 32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '24px'
              }}
            >
              <div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: '#FAF9F6', marginBottom: '4px' }}>
                  Tools in my workflow
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  Tools used across development, deployment, mobile prototyping, and local AI experiments.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {skills.tools.map((tool) => (
                  <div
                    key={tool.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      background: 'rgba(229, 184, 105, 0.08)',
                      border: '1px solid rgba(229, 184, 105, 0.25)',
                      color: '#E5B869',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.825rem'
                    }}
                  >
                    <Check size={14} />
                    <span>{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </div>

      </div>
    </section>
  );
}
