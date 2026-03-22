import React from 'react';
import portfolioData from '../data/portfolio.json';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Projects = () => {
  const { projects } = portfolioData;
  const displayProjects = projects.slice(0, 3);

  return (
    <section id="projects" className="section relative bg-alt">
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <h2 className="section-title">Featured Projects</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
          <AnimatePresence>
            {displayProjects.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card" 
                style={{ 
                  display: 'flex', flexDirection: 'column', 
                  padding: '2rem', background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-card)'
                }}
              >
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <span style={{ 
                  padding: '0.4rem 1rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: 600,
                  background: 'rgba(110,86,207,0.1)', color: 'var(--primary)', border: '1px solid rgba(110,86,207,0.2)'
                }}>
                  {project.category}
                </span>
                <a href={project.githubLink} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }}>
                  <Github size={24} />
                </a>
              </div>
              
              <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{project.title}</h3>
              
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2rem', flex: 1 }}>
                {project.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {project.tags.map(tag => (
                  <span key={tag} style={{
                    padding: '0.3rem 0.8rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 500,
                    background: 'var(--bg-main)', color: 'var(--text-secondary)'
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'flex-start' }}>
                <a href={project.githubLink} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', fontSize: '0.95rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
                  Source Code <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem' }}>
          <Link to="/projects" className="btn btn-secondary">
            View All Projects <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
