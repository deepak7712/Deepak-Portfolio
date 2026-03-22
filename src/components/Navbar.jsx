import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, User, Code, Briefcase, Award, Mail, FileText, LayoutGrid, FileCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', icon: <Home size={20} /> },
    { name: 'About', path: '/about', icon: <User size={20} /> },
    { name: 'Skills', path: '/skills', icon: <Code size={20} /> },
    { name: 'Projects', path: '/projects', icon: <LayoutGrid size={20} /> },
    { name: 'Experience', path: '/resume', icon: <Briefcase size={20} /> },
    { name: 'Certifications', path: '/certifications', icon: <FileCheck size={20} /> },
    { name: 'Awards', path: '/achievements', icon: <Award size={20} /> },
    { name: 'Connect', path: '/contact', icon: <Mail size={20} /> }
  ];

  return (
    <nav style={{ 
      position: 'fixed', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', 
      zIndex: 1000, width: 'fit-content', pointerEvents: 'none' 
    }}>
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{
          background: 'rgba(10, 10, 15, 0.85)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '999px',
          padding: '0.6rem 1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5), 0 0 20px rgba(0, 240, 255, 0.1)',
          pointerEvents: 'auto'
        }}
      >
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <NavLink 
              key={link.path} 
              to={link.path}
              style={{ textDecoration: 'none', position: 'relative' }}
            >
              <div 
                style={{
                  padding: '0.8rem',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                  transition: 'var(--transition)',
                  background: isActive ? 'rgba(0, 240, 255, 0.1)' : 'transparent',
                }}
                title={link.name}
              >
                {link.icon}
                
                {/* Active Indicator Tooltip - Floating Name */}
                <AnimatePresence>
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: -45 }}
                      exit={{ opacity: 0, y: 10 }}
                      style={{
                        position: 'absolute',
                        background: 'var(--bg-card)',
                        color: 'var(--text-primary)',
                        padding: '0.3rem 0.8rem',
                        borderRadius: '4px',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        border: '1px solid var(--border-color)',
                        pointerEvents: 'none',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {link.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </NavLink>
          );
        })}
        
        <div style={{ width: '1px', height: '24px', background: 'var(--border-color)', margin: '0 0.5rem' }}></div>
        
        <a 
          href="/Deepak_Resume.pdf" 
          download 
          style={{
            padding: '0.8rem',
            borderRadius: '50%',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary)'}
          onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
          title="Download CV"
        >
          <FileText size={20} />
        </a>
      </motion.div>
    </nav>
  );
};

export default Navbar;
