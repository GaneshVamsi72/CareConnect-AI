import React, { useState, useEffect } from 'react';
import { Heart, Users, Activity } from 'lucide-react';
import { getStats } from '../services/api';
import './StatsSection.css';

const StatsSection = () => {
  const [stats, setStats] = useState({
    totalRequests: 0,
    totalVolunteers: 0,
    patientsAssisted: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getStats();
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-card fade-in">
            <div className="stat-icon bg-blue-100">
              <Activity color="#2563EB" size={32} />
            </div>
            <h3 className="stat-value">{stats.totalRequests}</h3>
            <p className="stat-label">Support Requests</p>
          </div>
          
          <div className="stat-card fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="stat-icon bg-green-100">
              <Users color="#10B981" size={32} />
            </div>
            <h3 className="stat-value">{stats.totalVolunteers}</h3>
            <p className="stat-label">Registered Volunteers</p>
          </div>
          
          <div className="stat-card fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="stat-icon bg-red-100">
              <Heart color="#EF4444" size={32} />
            </div>
            <h3 className="stat-value">{stats.patientsAssisted}</h3>
            <p className="stat-label">Patients Assisted</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
