import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsSection from './components/StatsSection';
import AIChatbot from './components/AIChatbot';
import SupportForm from './components/SupportForm';
import VolunteerForm from './components/VolunteerForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <StatsSection />
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', padding: '5rem 1.5rem' }}>
        <div id="ai-assistant">
          <AIChatbot />
        </div>
        <div id="support">
          <SupportForm />
        </div>
        <div id="volunteer">
          <VolunteerForm />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
