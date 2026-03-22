import React from 'react';
import portfolioData from '../data/portfolio.json';
import { Github, Linkedin, Terminal, Download, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  const { personal } = portfolioData;

  return (
    <section id="hero" style={{ 
      position: 'relative', minHeight: '100vh', display: 'flex', 
      alignItems: 'center', overflow: 'hidden', paddingTop: '2rem' 
    }}>
      {/* Background Decoration */}
      <div style={{ 
        position: 'absolute', right: '-5%', top: '10%', fontSize: '20vw', 
        fontWeight: 900, color: 'rgba(255,255,255,0.02)', pointerEvents: 'none',
        fontFamily: 'var(--font-heading)', userSelect: 'none', zIndex: 0 
      }}>
        CLOUD
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          
          {/* Left: Content Area */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ width: '40px', height: '2px', background: 'var(--primary)' }}></div>
              <span style={{ 
                fontFamily: 'var(--font-mono)', color: 'var(--primary)', 
                fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.2em' 
              }}>
                Architecting the Future
              </span>
            </div>

            <h1 style={{ 
              fontSize: 'clamp(3.5rem, 8vw, 6rem)', lineHeight: 0.9, 
              marginBottom: '2rem', textTransform: 'uppercase' 
            }}>
              {personal.name.split('').map((char, i) => (
                <motion.span 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  style={{ display: 'inline-block' }}
                >
                  {char}
                </motion.span>
              ))}.
            </h1>

            <p style={{ 
              fontSize: '1.25rem', color: 'var(--text-secondary)', 
              maxWidth: '500px', marginBottom: '3rem', borderLeft: '2px solid var(--border-color)',
              paddingLeft: '1.5rem', lineHeight: 1.8
            }}>
              {personal.bio}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
              <Link to="/about" className="btn btn-primary">
                Read My Journey <ArrowRight size={18} />
              </Link>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <a href={personal.github} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '0.9rem' }}>
                  <Github size={20} />
                </a>
                <a href={personal.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '0.9rem' }}>
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Asymmetric Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ position: 'relative' }}
          >
            <div style={{ 
              position: 'relative', zIndex: 2, 
              background: 'var(--bg-card)', 
              padding: '1rem', 
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              boxShadow: '20px 20px 60px rgba(0,0,0,0.5)',
              transform: 'rotate(2deg)'
            }}>
              <div style={{ overflow: 'hidden', borderRadius: 'var(--radius-md)', aspectRatio: '4/5' }}>
                <img src="/Profile.jpeg" alt={personal.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '1.5rem 0.5rem 0.5rem' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Identity Card / VER. 1.0</span>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#ff0055', boxShadow: '0 0 10px #ff0055' }}></div>
                 </div>
                 <h3 style={{ marginTop: '0.5rem', fontSize: '1.2rem', color: 'var(--text-primary)' }}>{personal.title}</h3>
              </div>
            </div>
            
            {/* Decal Suffix */}
            <div style={{ 
              position: 'absolute', top: '-2rem', right: '-2rem', 
              width: '120px', height: '120px', border: '2px solid var(--primary)',
              borderRadius: '50%', borderStyle: 'dashed', zIndex: 1,
              opacity: 0.3, animation: 'spin 20s linear infinite'
            }}></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
