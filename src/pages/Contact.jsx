import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, CheckCircle, Loader2, Globe } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle');
  const formRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS configuration is missing in environment variables.');
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
      return;
    }

    emailjs.sendForm(serviceId, templateId, formRef.current, {
      publicKey: publicKey,
    })
      .then((result) => {
        console.log('SUCCESS!', result.text);
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      }, (error) => {
        console.error('FAILED...', error.text || error);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="page-container container" style={{ paddingBottom: '12rem' }}>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1.5fr', gap: '6rem', alignItems: 'start' }}>
        
        {/* Left Side: Massive Typography */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
           <h2 className="section-title" style={{ fontSize: '6rem', lineHeight: 0.8, marginBottom: '4rem' }}>LET'S <br/> <span className="text-gradient">TALK.</span></h2>
           
           <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ borderLeft: '2px solid var(--primary)', paddingLeft: '1.5rem' }}>
                 <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Network Address</p>
                 <a href="mailto:sangwandeepak593@gmail.com" style={{ fontSize: '1.3rem', color: 'var(--text-primary)', fontWeight: 700 }}>sangwandeepak593@gmail.com</a>
              </div>

              <div style={{ borderLeft: '2px solid var(--secondary)', paddingLeft: '1.5rem' }}>
                 <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Uplink Channels</p>
                 <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
                    <a href="http://www.linkedin.com/in/deepak-d24" target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '0.8rem' }}><Linkedin size={20} /></a>
                    <a href="https://github.com/deepak7712" target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '0.8rem' }}><Github size={20} /></a>
                 </div>
              </div>
           </div>
        </motion.div>

        {/* Right Side: Terminal Form */}
        <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="card" style={{ padding: '3rem', border: '1px solid var(--border-color)', background: 'var(--bg-alt)' }}
        >
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
              <Globe size={18} className="text-primary" />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>ESTABLISHING_LINK...</span>
           </div>

           <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>[01] Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required
                       style={{ background: 'transparent', border: 'none', borderBottom: '1px solid var(--border-color)', color: 'var(--text-primary)', padding: '0.5rem 0', outline: 'none', fontSize: '1.1rem' }} />
                 </div>
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>[02] Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required
                       style={{ background: 'transparent', border: 'none', borderBottom: '1px solid var(--border-color)', color: 'var(--text-primary)', padding: '0.5rem 0', outline: 'none', fontSize: '1.1rem' }} />
                 </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                 <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>[03] Message Body</label>
                 <textarea name="message" value={formData.message} onChange={handleChange} rows="4" required
                    style={{ background: 'transparent', border: 'none', borderBottom: '1px solid var(--border-color)', color: 'var(--text-primary)', padding: '0.5rem 0', outline: 'none', fontSize: '1.1rem', resize: 'none' }} />
              </div>

              <button type="submit" className="btn btn-primary" disabled={status === 'sending'} style={{ alignSelf: 'flex-start', padding: '1rem 3rem' }}>
                 {status === 'sending' ? (
                   <>In Progress <Loader2 className="animate-spin" size={18} /></>
                 ) : status === 'success' ? (
                   <>Sent Successful <CheckCircle size={18} /></>
                 ) : status === 'error' ? (
                   <>Send Failed <MapPin size={18} /></>
                 ) : (
                   <>Execute Send <Send size={18} /></>
                 )}
              </button>
           </form>
        </motion.div>

      </div>

    </div>
  );
};

export default Contact;
