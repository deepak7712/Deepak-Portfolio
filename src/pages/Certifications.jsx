import React, { useState } from 'react';
import portfolioData from '../data/portfolio.json';
import { ExternalLink, Award, FileCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import Modal from '../components/Modal';

const certExtras = {
  "Introduction to Internet of Things": { image: '/assets/Certs/Nptel_cert.png' },
  "Responsive Web Design": { image: '/assets/Certs/responsive_cert.png' },
  "Spoken English Course": { image: '/assets/Certs/Spoken_eng_cert.png' },
  "Introduction to Python": { image: '/assets/Certs/python_cert.png' },
  "Computer Programming": { image: '/assets/Certs/computer_programming_cert.png' },
  "AWS Academy Graduate-Cloud Architecting-Training Badge": { image: '/assets/Certs/Aws_cert.png' }
};

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const { certifications } = portfolioData;

  // Filter out the Training Certificate if it somehow still exists in the data list
  const filteredCerts = certifications.filter(c => c.title !== "Training Certificate");

  const enhancedCerts = filteredCerts.map(c => ({
    ...c,
    ...(certExtras[c.title] || { image: '/assets/Certs/python_cert.png' })
  }));

  return (
    <div className="page-container container" style={{ paddingBottom: '10rem' }}>
      
      <div style={{ marginBottom: '5rem' }}>
        <h2 className="section-title">Credentials</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '700px' }}>
          Verified technical proficiency and professional architecture specializations.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
        {enhancedCerts.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            className="card"
            onClick={() => setSelectedCert(cert)}
            style={{ 
              padding: '2rem', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-color)',
              cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '2rem' 
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
               <div style={{ padding: '1rem', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                  <FileCheck size={32} className="text-primary" />
               </div>
               <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>CERT_ID_0{index + 1}</span>
            </div>

            <div style={{ flex: 1 }}>
               <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.5rem', lineHeight: 1.2 }}>{cert.title}</h3>
               <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Issued by {cert.issuer}</p>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)' }}>{cert.date}</span>
               <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  Verify <ExternalLink size={14} />
               </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Modal 
        isOpen={!!selectedCert}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title}
        subtitle={`${selectedCert?.issuer} | Verified`}
        description={selectedCert?.description || selectedCert?.modalContent || "Architectural proficiency validation."}
        image={selectedCert?.image}
        demoLink={selectedCert?.link}
        demoLinkLabel="View Full Certificate"
        date={selectedCert?.date}
      />
    </div>
  );
};

export default Certifications;
