import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navigation from './Navigation';
import config from '../config';
import './Dashboard.css';

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        // Updated URL using config
        const response = await axios.get(`${config.API_BASE_URL}/user/1`);
        setUserData(response.data);
        setError(null);
      } catch (error) {
        console.error('Error fetching user data:', error);
        setError('Failed to load user data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) {
    return (
      <div>
        <Navigation />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Navigation />
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navigation />
      <div className="dashboard">
        <header className="dashboard-header">
          <h1>Welcome back, {userData.name}! 👋</h1>
          <p className="welcome-subtitle">Here's your impact summary</p>
        </header>
        
        <div className="dashboard-content">
          <div className="card highlight-card">
            <div className="card-icon">🔗</div>
            <h3>Your Referral Code</h3>
            <div className="referral-code">{userData.referralCode}</div>
            <button className="copy-button" onClick={() => navigator.clipboard.writeText(userData.referralCode)}>
              Copy Code
            </button>
          </div>
          
          <div className="card highlight-card">
            <div className="card-icon">💰</div>
            <h3>Total Donations Raised</h3>
            <div className="donation-amount">${userData.totalDonations.toLocaleString()}</div>
            <div className="progress-bar">
              <div className="progress-fill" style={{width: Math.min((userData.totalDonations / 5000) * 100, 100) + '%'}}></div>
            </div>
            <p className="progress-text">Goal: $5,000</p>
          </div>
          
          <div className="card">
            <div className="card-icon">🏆</div>
            <h3>Your Achievements</h3>
            <div className="rewards">
              {userData.rewards.map((reward, index) => (
                <span key={index} className="reward-badge">{reward}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
