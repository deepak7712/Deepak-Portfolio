import React from 'react';
import portfolioData from '../data/portfolio.json';
import { motion } from 'framer-motion';
import { Award, Zap, Star, Code, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AchievementsSection = () => {
  const { achievements } = portfolioData;
  const displayAchievements = achievements.slice(0, 3).map((ach) => {
    let icon = <Award className="text-primary" size={24} />;
    const title = ach.title.toLowerCase();
    if (title.includes('hackathon') || title.includes('iot') || title.includes('agriculture')) {
      icon = <Zap className="text-accent-secondary" size={24} />;
    } else if (title.includes('aws') || title.includes('cloud')) {
      icon = <Star className="text-primary" size={24} />;
    } else if (title.includes('hackerrank') || title.includes('code')) {
      icon = <Code className="text-secondary" size={24} />;
    }

    return {
      ...ach,
      icon: icon
    };
  });

  return (
    <section id="achievements" className="section bg-alt" style={{ overflow: 'hidden' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
              Milestones & Recognition
            </span>
            <h2 className="section-title" style={{ margin: '1rem 0 0' }}>Awards</h2>
          </div>
          <Link to="/achievements" className="btn btn-secondary" style={{ marginBottom: '0.5rem' }}>
            Gallery <ArrowUpRight size={18} />
          </Link>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
          {displayAchievements.map((ach, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card"
              style={{ 
                gridColumn: index === 0 ? 'span 2' : 'span 1',
                display: 'flex', flexDirection: 'column', gap: '1rem',
                minHeight: '280px', justifyContent: 'space-between'
              }}
            >
              <div style={{ 
                width: '50px', height: '50px', borderRadius: '8px', background: 'rgba(0,0,0,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)'
              }}>
                {ach.icon}
              </div>
              
              <div>
                <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.75rem', lineHeight: 1.2 }}>{ach.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{ach.description}</p>
              </div>

              <div style={{ 
                borderTop: '1px solid var(--border-color)', paddingTop: '1rem', 
                fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' 
              }}>
                Recorded: {ach.date}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AchievementsSection;
