import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import PageTransition from './components/PageTransition';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Certifications from './pages/Certifications';
import Achievements from './pages/Achievements';
import Resume from './pages/Resume';
import Contact from './pages/Contact';

function App() {
  const location = useLocation();

  return (
    <div className="app-container">
      <div className="bg-atmosphere">
        {/* The atmosphere is now controlled via CSS radial gradients and grids */}
      </div>
      
      <Navbar />
      
      <main style={{ minHeight: '100vh' }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/skills" element={<PageTransition><Skills /></PageTransition>} />
            <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
            <Route path="/certifications" element={<PageTransition><Certifications /></PageTransition>} />
            <Route path="/achievements" element={<PageTransition><Achievements /></PageTransition>} />
            <Route path="/resume" element={<PageTransition><Resume /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>

      <footer style={{
        borderTop: '1px solid var(--border-color)', 
        padding: '4rem 0 8rem 0', // Extra bottom padding for the floating nav
        background: 'rgba(10, 10, 15, 0.5)', 
        color: 'var(--text-muted)', 
        fontSize: '0.75rem', 
        textAlign: 'center',
        fontFamily: 'var(--font-mono)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em'
      }}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} DEEPAK_ARCHITECT // ALL_SYSTEMS_OPERATIONAL</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
