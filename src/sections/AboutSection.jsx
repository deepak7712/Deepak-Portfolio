import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Target, Zap, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutSection = () => {
  return (
    <section id="about" className="section" style={{ background: 'var(--bg-main)' }}>
      <div className="container">
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
          
          {/* Bento Box 1: Large Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card" 
            style={{ gridColumn: 'span 8', gridRow: 'span 2', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ background: 'rgba(0, 240, 255, 0.1)', padding: '0.75rem', borderRadius: '8px' }}>
                <ShieldCheck className="text-primary" size={28} />
              </div>
              <h2 style={{ fontSize: '2.5rem', textTransform: 'uppercase', margin: 0 }}>My Approach</h2>
            </div>
            
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
              I see coding not just as writing code, but as a way to solve real-world problems. My approach focuses on understanding concepts deeply and applying them through practical implementation. I believe in building solutions step by step, ensuring clarity, efficiency, and scalability in everything I create.
            </p>
            
            <Link to="/about" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
              Detailed Journey <ArrowRight size={18} />
            </Link>
          </motion.div>

          {/* Bento Box 2: Quick Status */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card" 
            style={{ 
                gridColumn: 'span 4', background: 'var(--bg-alt)', 
                display: 'flex', flexDirection: 'column', gap: '1rem' 
            }}
          >
             <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Current Status</h3>
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <MapPin className="text-secondary" size={20} />
                <span style={{ fontSize: '0.95rem' }}>Based in Haryana, India</span>
             </div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Target className="text-secondary" size={20} />
                <span style={{ fontSize: '0.95rem' }}>B.Tech CSE (3rd Year)</span>
             </div>
          </motion.div>

          {/* Bento Box 3: Passion Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="card" 
            style={{ 
                gridColumn: 'span 4', border: '1px dashed var(--border-color)',
                display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' 
            }}
          >
             <Cpu className="text-primary" size={40} style={{ marginBottom: '1.5rem' }} />
             <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Cloud Passionate</h3>
             <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Focusing on AWS Architecture and Scalable Systems</p>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
