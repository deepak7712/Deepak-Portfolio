import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Cpu, Code2, Globe, Server, Laptop, CheckCircle, FileCode } from 'lucide-react';

const About = () => {
  return (
    <div className="page-container container" style={{ paddingBottom: '10rem' }}>
      
      {/* Asymmetric Header */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginBottom: '8rem', alignItems: 'start' }}>
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
           <h2 className="section-title" style={{ fontSize: '5rem', lineHeight: 0.8, marginBottom: '3rem' }}>Deepak <br/> <span className="text-gradient">Architect.</span></h2>
           <div style={{ paddingLeft: '1rem', borderLeft: '4px solid var(--primary)' }}>
              <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                 A Computer Science professional focusing on the intersection of Cloud Engineering and Scalable Application Design.
              </p>
           </div>
        </motion.div>
        
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
            className="card" style={{ background: 'var(--bg-alt)', border: '2px solid var(--border-color)', position: 'relative' }}
        >
           <div style={{ position: 'absolute', top: '-1rem', right: '2rem', background: 'var(--primary)', color: 'var(--bg-main)', padding: '0.2rem 1rem', fontFamily: 'var(--font-mono)', fontSize: '0.7rem' }}>
              SYS_LOG: 2026.03
           </div>
           <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>The Mission</h3>
           <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.8 }}>
              I see coding not just as writing code, but as a way to solve real-world problems. My approach focuses on understanding concepts deeply and applying them through practical implementation. I believe in building solutions step by step, ensuring clarity, efficiency, and scalability in everything I create.
           </p>
        </motion.div>
      </div>

      {/* Grid Features */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '8rem' }}>
         {[
           { icon: <Globe size={24} />, label: 'Location', value: 'Haryana, India' },
           { icon: <Target size={24} />, label: 'Focus', value: 'Cloud Architecture' },
           { icon: <Cpu size={24} />, label: 'System', value: 'B.Tech CSE' },
           { icon: <Code2 size={24} />, label: 'Method', value: 'Practical Native' }
         ].map((item, i) => (
           <motion.div 
            key={i} 
            whileHover={{ y: -5 }}
            className="card" 
            style={{ padding: '1.5rem', textAlign: 'center', background: 'rgba(255,255,255,0.01)' }}
           >
              <div style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>{item.icon}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>{item.label}</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 700 }}>{item.value}</div>
           </motion.div>
         ))}
      </div>

      {/* Detailed Journey */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem' }}>
         <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
               <Shield className="text-secondary" /> Technical Journey
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.8 }}>
               <p>My journey started with curiosity about how things work, which gradually turned into a strong interest in development and problem-solving. Over time, I’ve focused on gaining hands-on experience by working on real projects.</p>
               <p>I enjoy working with web development, cloud technologies like AWS, and exploring AI-based applications. With every project, my goal is to learn something new and continuously improve my skills.</p>
            </div>
         </motion.div>

         <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true }} transition={{ delay: 0.2 }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
               <CheckCircle className="text-primary" /> Core Disciplines
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
               {[
                 { icon: <Server size={20} />, text: 'AWS Infrastructure & Cloud Scaling' },
                 { icon: <Laptop size={20} />, text: 'Full-Stack Technical Implementation' },
                 { icon: <FileCode size={20} />, text: 'Data Structures & Algorithmic Optimization' }
               ].map((item, i) => (
                 <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ color: 'var(--primary)' }}>{item.icon}</div>
                    <span style={{ fontSize: '1rem' }}>{item.text}</span>
                 </div>
               ))}
            </div>
         </motion.div>
      </div>

    </div>
  );
};

export default About;
