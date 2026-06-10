import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--text-main)', color: 'white', padding: '3rem 0 1rem', marginTop: '4rem' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        <div>
          <h3 style={{ color: 'white', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ color: 'var(--primary)' }}>➕</span> CareConnect AI
          </h3>
          <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
            Supporting Patients. Empowering Volunteers. Strengthening Healthcare Communities.
          </p>
        </div>
        
        <div>
          <h4 style={{ color: 'white', marginBottom: '1rem' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0, color: '#94a3b8', fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><a href="#home">Home</a></li>
            <li><a href="#ai-assistant">AI Assistant</a></li>
            <li><a href="#support">Support Request</a></li>
            <li><a href="#volunteer">Volunteer</a></li>
          </ul>
        </div>
        
        <div>
          <h4 style={{ color: 'white', marginBottom: '1rem' }}>Contact</h4>
          <ul style={{ listStyle: 'none', padding: 0, color: '#94a3b8', fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li>Email: contact@careconnectai.org</li>
            <li>Phone: +1 (555) 123-4567</li>
            <li>Address: 123 Healthcare Ave, NY</li>
          </ul>
        </div>
      </div>
      
      <div style={{ textAlign: 'center', color: '#64748b', fontSize: '0.75rem', borderTop: '1px solid #334155', paddingTop: '1.5rem', marginTop: '2rem' }}>
        &copy; {new Date().getFullYear()} CareConnect AI. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
