import React from 'react';
import portfolioData from '../data/portfolio.json';
import { ArrowRight, FileCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Certifications = () => {
  const { certifications } = portfolioData;
  const displayCerts = certifications.slice(0, 3);

  return (
    <section id="certifications" className="section" style={{ background: 'var(--bg-main)' }}>
      <div className="container">
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
              Validation & Verification
            </span>
            <h2 className="section-title" style={{ margin: '1rem 0 0' }}>Certifications</h2>
          </div>
          <Link to="/certifications" className="btn btn-secondary" style={{ marginBottom: '0.5rem' }}>
            Reference <ArrowRight size={18} />
          </Link>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {displayCerts.map((cert, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card"
              style={{ 
                padding: '2rem', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-color)',
                display: 'flex', flexDirection: 'column', gap: '1.5rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                 <div style={{ padding: '0.8rem', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                    <FileCheck size={24} className="text-primary" />
                 </div>
                 <span style={{ fontSize: '0.6rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>VERIFIED_SYS</span>
              </div>

              <div style={{ flex: 1 }}>
                 <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>{cert.title}</h3>
                 <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{cert.issuer}</p>
              </div>

              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', display: 'flex', justifyContent: 'space-between' }}>
                 <span>{cert.date}</span>
                 <span style={{ opacity: 0.3, letterSpacing: '0.2em' }}>*****</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
