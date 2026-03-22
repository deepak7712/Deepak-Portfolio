import React from 'react';
import portfolioData from '../data/portfolio.json';
import { motion } from 'framer-motion';
import { Award, Code, Zap, Star } from 'lucide-react';

const Achievements = () => {
  const { achievements, hackathons } = portfolioData;

  const allAchievements = achievements.map((ach) => {
    let icon = <Award className="text-primary" size={24} />;
    const title = ach.title.toLowerCase();
    if (title.includes('hackathon') || title.includes('iot') || title.includes('agriculture')) {
      icon = <Zap className="text-secondary" size={24} />;
    } else if (title.includes('aws') || title.includes('cloud')) {
      icon = <Star className="text-primary" size={24} />;
    } else if (title.includes('hackerrank') || title.includes('code')) {
      icon = <Code className="text-accent-secondary" size={24} />;
    }

    return {
      ...ach,
      icon: icon
    };
  });

  return (
    <div className="page-container container" style={{ paddingBottom: '10rem' }}>
      
      <div style={{ marginBottom: '5rem' }}>
        <h2 className="section-title">Wall of Fame</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '800px' }}>
          {hackathons.summary}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {allAchievements.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="card"
            style={{ 
              display: 'flex', flexDirection: 'column', gap: '1.5rem', 
              background: index % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-alt)',
              borderBottom: index % 2 === 0 ? '2px solid var(--primary)' : '2px solid var(--secondary)'
            }}
          >
            <div style={{ 
              width: '60px', height: '60px', borderRadius: '4px', background: 'rgba(0,0,0,0.5)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)'
            }}>
              {item.icon}
            </div>

            <div>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
                {item.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                {item.description}
              </p>
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{item.date}</span>
               <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: index % 2 === 0 ? 'var(--primary)' : 'var(--secondary)' }}></div>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
};

export default Achievements;
