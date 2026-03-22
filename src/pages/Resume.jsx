import React from 'react';
import portfolioData from '../data/portfolio.json';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Calendar, ChevronRight, ExternalLink } from 'lucide-react';

const Resume = () => {
  const { education, experience } = portfolioData;

  return (
    <div className="page-container container" style={{ paddingBottom: '10rem' }}>
      
      <div style={{ marginBottom: '6rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
          Academic & Professional
        </span>
        <h2 className="section-title" style={{ marginTop: '1rem' }}>Resume Journey</h2>
      </div>

      <div style={{ position: 'relative' }}>
        {/* Central Vertical Line */}
        <div style={{ 
          position: 'absolute', left: '50%', top: 0, bottom: 0, width: '2px', 
          background: 'var(--border-color)', transform: 'translateX(-50%)',
          display: 'block' 
        }}></div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
          
          {/* TRACK 1: EDUCATION */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
            <div style={{ textAlign: 'right' }}>
               <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginBottom: '2rem', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1.8rem', textTransform: 'uppercase' }}>Education</h3>
                  <div style={{ background: 'var(--primary)', color: 'var(--bg-main)', padding: '0.5rem', borderRadius: '4px' }}>
                     <GraduationCap size={24} />
                  </div>
               </div>
               
               {education.map((edu, i) => (
                 <motion.div 
                   key={i} 
                   initial={{ opacity: 0, x: -30 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   className="card" 
                   style={{ marginBottom: '1.5rem', textAlign: 'right' }}
                 >
                   <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem' }}>{edu.duration}</span>
                   <h4 style={{ margin: '0.5rem 0', fontSize: '1.2rem' }}>{edu.institution}</h4>
                   <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{edu.degree}</p>
                   <div style={{ marginTop: '1rem', padding: '0.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '4px', display: 'inline-block' }}>
                      <span style={{ fontSize: '0.8rem' }}>{edu.metricLabel}: <strong>{edu.metricValue}</strong></span>
                   </div>
                 </motion.div>
               ))}
            </div>
            <div style={{ paddingLeft: '2rem' }}>
                {/* Visual Placeholder for alternate side */}
            </div>
          </div>

          {/* TRACK 2: TRAINING (Shifted to right) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
            <div style={{ paddingRight: '2rem' }}>
                {/* Visual Placeholder for alternate side */}
            </div>
            <div>
               <div style={{ display: 'flex', justifyContent: 'flex-start', gap: '1rem', marginBottom: '2rem', alignItems: 'center' }}>
                  <div style={{ background: 'var(--secondary)', color: 'var(--bg-main)', padding: '0.5rem', borderRadius: '4px' }}>
                     <Briefcase size={24} />
                  </div>
                  <h3 style={{ fontSize: '1.8rem', textTransform: 'uppercase' }}>Professional Training</h3>
               </div>
               
               {experience.map((exp, i) => (
                 <motion.div 
                   key={i} 
                   initial={{ opacity: 0, x: 30 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   className="card" 
                   style={{ marginBottom: '1.5rem', textAlign: 'left', borderLeft: '4px solid var(--secondary)' }}
                 >
                   <span style={{ color: 'var(--secondary)', fontWeight: 700, fontSize: '0.9rem' }}>{exp.duration}</span>
                   <h4 style={{ margin: '0.5rem 0', fontSize: '1.2rem' }}>{exp.organization}</h4>
                   <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{exp.description}</p>
                   {exp.certificateLink && (
                      <a 
                        href={exp.certificateLink} 
                        target="_blank" 
                        rel="noreferrer"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', fontSize: '0.85rem', color: 'var(--primary)' }}
                      >
                         Verify Credential <ExternalLink size={14} />
                      </a>
                   )}
                 </motion.div>
               ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Resume;
