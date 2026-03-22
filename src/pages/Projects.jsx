import React, { useState } from 'react';
import portfolioData from '../data/portfolio.json';
import { ExternalLink, Github, Terminal as TerminalIcon, FileCode } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ['All', 'Cloud', 'AI Applications', 'Core CS'];

const Projects = () => {
  const [activeTab, setActiveTab] = useState('All');
  const { projects } = portfolioData;

  const filteredProjects = activeTab === 'All'
    ? projects
    : projects.filter(p => p.category === activeTab || p.tags.includes(activeTab));

  return (
    <div className="page-container container" style={{ paddingBottom: '10rem' }}>
      
      <div style={{ marginBottom: '5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem' }}>
        <div>
           <h2 className="section-title">Deployment Logs</h2>
           <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', fontSize: '1.1rem' }}>
             A sequential record of technical implementations, architected with precision and performance in mind.
           </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              style={{
                background: activeTab === cat ? 'var(--bg-card)' : 'transparent',
                color: activeTab === cat ? 'var(--primary)' : 'var(--text-muted)',
                border: '1px solid ' + (activeTab === cat ? 'var(--primary)' : 'var(--border-color)'),
                padding: '0.5rem 1rem',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-mono)',
                textTransform: 'uppercase'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="card"
              style={{ 
                padding: 0, overflow: 'hidden', border: '1px solid var(--border-color)',
                display: 'grid', gridTemplateColumns: '80px 1fr'
              }}
            >
              {/* Index Column */}
              <div style={{ 
                background: 'rgba(255,255,255,0.03)', borderRight: '1px solid var(--border-color)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '2rem', fontWeight: 900, color: 'var(--text-muted)', opacity: 0.2
              }}>
                0{index + 1}
              </div>

              {/* Content Area */}
              <div style={{ padding: '2.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                   <div style={{ display: 'flex', items: 'center', gap: '1rem' }}>
                      <TerminalIcon size={20} className="text-primary" />
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        PROJECT_ID: {project.id || project.title.substring(0,4).toUpperCase()}
                      </span>
                   </div>
                   <div style={{ display: 'flex', gap: '1rem' }}>
                      <a href={project.githubLink} target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)' }}>
                        <Github size={20} />
                      </a>
                   </div>
                </div>

                <h3 style={{ fontSize: '2rem', marginBottom: '1rem', textTransform: 'uppercase' }}>{project.title}</h3>
                
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2rem', maxWidth: '800px' }}>
                  {project.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem' }}>
                  {project.tags.map(tag => (
                    <span key={tag} style={{ 
                      fontSize: '0.7rem', fontFamily: 'var(--font-mono)', padding: '0.3rem 0.8rem', 
                      background: 'rgba(0, 240, 255, 0.05)', color: 'var(--primary)', border: '1px solid rgba(0, 240, 255, 0.1)' 
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                   <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem' }}>
                      Source <FileCode size={16} />
                   </a>
                   <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      STATUS: DEPLOYED_STABLE
                   </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
};

export default Projects;
