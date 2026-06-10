import React, { useState } from 'react';
import { submitSupportRequest } from '../services/api';
import AITriageResult from './AITriageResult';
import './SupportForm.css';

const SupportForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    email: '',
    supportType: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await submitSupportRequest(formData);
      setResult(response.request.aiAssessment);
      setFormData({ name: '', age: '', phone: '', email: '', supportType: '', description: '' });
    } catch (err) {
      setError('Failed to submit request. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card form-card">
      <h2>Patient Support Request</h2>
      <p className="form-subtitle">Submit your request and our AI will prioritize it for our team.</p>
      
      <form onSubmit={handleSubmit} className="support-form">
        <div className="form-row">
          <div className="form-group">
            <label>Patient Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Age</label>
            <input type="number" name="age" value={formData.age} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-group">
          <label>Support Type</label>
          <select name="supportType" value={formData.supportType} onChange={handleChange} required>
            <option value="">Select Support Type</option>
            <option value="Cancer Guidance">Cancer Guidance</option>
            <option value="Financial Assistance">Financial Assistance</option>
            <option value="Volunteer Support">Volunteer Support</option>
            <option value="Mental Health Support">Mental Health Support</option>
            <option value="Medical Information">Medical Information</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea 
            name="description" 
            rows="4" 
            value={formData.description} 
            onChange={handleChange} 
            placeholder="Please describe your situation in detail..."
            required
          ></textarea>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
          {loading ? 'Processing...' : 'Submit Support Request'}
        </button>
      </form>

      {result && <AITriageResult result={result} />}
    </div>
  );
};

export default SupportForm;
