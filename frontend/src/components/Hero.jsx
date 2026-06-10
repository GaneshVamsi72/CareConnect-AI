import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero fade-in">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">CareConnect AI</h1>
          <h3 className="hero-subtitle">
            Supporting Patients.<br />
            Empowering Volunteers.<br />
            Strengthening Healthcare Communities.
          </h3>
          <p className="hero-description">
            A healthcare NGO support platform powered by automation and AI-assisted triaging.
          </p>
          <div className="hero-buttons">
            <button onClick={() => scrollTo('support')} className="btn btn-primary">Request Support</button>
            <button onClick={() => scrollTo('volunteer')} className="btn btn-secondary">Become a Volunteer</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">
            <span className="heart-icon">💙</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
