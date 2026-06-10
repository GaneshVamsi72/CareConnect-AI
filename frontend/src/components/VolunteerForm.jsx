import React, { useState } from 'react';
import { registerVolunteer } from '../services/api';

const VolunteerForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skills: '',
    availability: '',
    motivation: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await registerVolunteer(formData);
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', skills: '', availability: '', motivation: '' });
    } catch (err) {
      setError('Failed to register. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="card form-card text-center fade-in" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🙌</div>
        <h2 style={{ marginBottom: '1rem' }}>Thank You!</h2>
        <p style={{ color: 'var(--text-light)', fontSize: '1.125rem' }}>
          Thank you for joining CareConnect AI. Your support can make a meaningful difference.
        </p>
        <button onClick={() => setSuccess(false)} className="btn btn-outline" style={{ marginTop: '2rem' }}>
          Register Another Volunteer
        </button>
      </div>
    );
  }

  return (
    <div className="card form-card">
      <h2>Volunteer Registration</h2>
      <p className="form-subtitle">Join our community and help make a difference in healthcare.</p>
      
      <form onSubmit={handleSubmit} className="support-form">
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-group">
          <label>Skills / Expertise</label>
          <input type="text" name="skills" value={formData.skills} onChange={handleChange} placeholder="e.g. Medical background, counseling, driving..." required />
        </div>

        <div className="form-group">
          <label>Availability</label>
          <select name="availability" value={formData.availability} onChange={handleChange} required>
            <option value="">Select Availability</option>
            <option value="Weekdays">Weekdays</option>
            <option value="Weekends">Weekends</option>
            <option value="Flexible">Flexible</option>
          </select>
        </div>

        <div className="form-group">
          <label>Motivation</label>
          <textarea 
            name="motivation" 
            rows="3" 
            value={formData.motivation} 
            onChange={handleChange} 
            placeholder="Why do you want to volunteer with us?"
            required
          ></textarea>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="btn btn-secondary submit-btn" disabled={loading}>
          {loading ? 'Processing...' : 'Register as Volunteer'}
        </button>
      </form>
    </div>
  );
};

export default VolunteerForm;
