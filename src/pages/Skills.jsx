import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const allSkills = [
  { name: 'C', percentage: 85, category: 'Languages', icon: 'devicon-c-plain colored' },
  { name: 'C++', percentage: 90, category: 'Languages', icon: 'devicon-cplusplus-plain colored' },
  { name: 'Java', percentage: 80, category: 'Languages', icon: 'devicon-java-plain colored' },
  { name: 'Python', percentage: 75, category: 'Languages', icon: 'devicon-python-plain colored' },
  { name: 'HTML5', percentage: 85, category: 'Web', icon: 'devicon-html5-plain colored' },
  { name: 'CSS', percentage: 80, category: 'Web', icon: 'devicon-css3-plain colored' },
  { name: 'AWS', percentage: 75, category: 'Tools & DB', icon: 'devicon-amazonwebservices-plain-wordmark colored' },
  { name: 'Docker', percentage: 70, category: 'Tools & DB', icon: 'devicon-docker-plain colored' },
  { name: 'MySQL', percentage: 80, category: 'Tools & DB', icon: 'devicon-mysql-plain colored' },
  { name: 'MongoDB', percentage: 75, category: 'Tools & DB', icon: 'devicon-mongodb-plain colored' },
  { name: 'Git', percentage: 85, category: 'Tools & DB', icon: 'devicon-git-plain colored' },
  { name: 'GitHub', percentage: 90, category: 'Tools & DB', icon: 'devicon-github-original' },
  { name: 'Postman', percentage: 80, category: 'Tools & DB', icon: 'devicon-postman-plain colored' },
  { name: 'DSA', percentage: 90, category: 'Core', icon: 'devicon-code-plain colored' }
];

const categories = ['All', 'Languages', 'Web', 'Tools & DB', 'Core'];

const Skills = () => {
  const [activeTab, setActiveTab] = useState('All');

  const filteredSkills = activeTab === 'All' 
    ? allSkills 
    : allSkills.filter(skill => skill.category === activeTab);

  return (
    <div className="page-container container" style={{ paddingBottom: '10rem' }}>
      
      <div style={{ marginBottom: '5rem' }}>
        <h2 className="section-title">Technical Kernel</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              style={{
                background: activeTab === cat ? 'var(--primary)' : 'transparent',
                color: activeTab === cat ? 'var(--bg-main)' : 'var(--text-secondary)',
                border: activeTab === cat ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                padding: '0.4rem 1.2rem',
                borderRadius: '4px',
                cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                transition: 'all 0.3s ease'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill, index) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="card"
              style={{ 
                padding: '1.5rem', 
                background: 'rgba(255,255,255,0.02)', 
                border: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem'
              }}
            >
              <div style={{ 
                fontSize: '2.5rem', opacity: 0.8, filter: 'grayscale(1)', transition: '0.3s' 
              }} className="skill-icon">
                <i className={skill.icon}></i>
              </div>
              
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1rem', fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>{skill.name}</h3>
                  <span style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: 800 }}>{skill.percentage}%</span>
                </div>
                <div style={{ width: '100%', height: '2px', background: 'rgba(255,255,255,0.1)' }}>
                   <div style={{ width: `${skill.percentage}%`, height: '100%', background: 'var(--primary)' }}></div>
                </div>
              </div>

              {/* Decorative Corner Label */}
              <div style={{ 
                position: 'absolute', top: '0.5rem', right: '0.5rem', 
                fontSize: '0.5rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' 
              }}>
                [ {skill.category.substring(0,3).toUpperCase()} ]
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
};

export default Skills;
