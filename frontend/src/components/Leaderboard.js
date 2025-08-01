import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navigation from './Navigation';
import config from '../config';
import './Leaderboard.css';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [animateItems, setAnimateItems] = useState(false);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        setLoading(true);
        // Updated URL using config
        const response = await axios.get(`${config.API_BASE_URL}/leaderboard`);
        setLeaderboard(response.data);
        
        // Trigger animation after data loads
        setTimeout(() => setAnimateItems(true), 300);
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);
  if (loading) {
    return (
      <div>
        <Navigation />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading leaderboard...</p>
        </div>
      </div>
    );
  }

  const getRankEmoji = (index) => {
    switch(index) {
      case 0: return '🥇';
      case 1: return '🥈';
      case 2: return '🥉';
      default: return '🏅';
    }
  };

  const getRankClass = (index) => {
    switch(index) {
      case 0: return 'gold';
      case 1: return 'silver';
      case 2: return 'bronze';
      default: return 'regular';
    }
  };

  const calculateProgress = (amount, maxAmount) => {
    return Math.min((amount / maxAmount) * 100, 100);
  };

  const maxDonation = Math.max(...leaderboard.map(user => user.donations));

  return (
    <div>
      <Navigation />
      <div className="leaderboard-page">
        <div className="leaderboard-hero">
          <div className="hero-content">
            <h1>🏆 Leaderboard</h1>
            <p className="hero-subtitle">Celebrating our top fundraising champions</p>
            <div className="stats-bar">
              <div className="stat">
                <span className="stat-number">{leaderboard.length}</span>
                <span className="stat-label">Active Interns</span>
              </div>
              <div className="stat">
                <span className="stat-number">
                  ${leaderboard.reduce((total, user) => total + user.donations, 0).toLocaleString()}
                </span>
                <span className="stat-label">Total Raised</span>
              </div>
              <div className="stat">
                <span className="stat-number">${Math.round(leaderboard.reduce((total, user) => total + user.donations, 0) / leaderboard.length).toLocaleString()}</span>
                <span className="stat-label">Average</span>
              </div>
            </div>
          </div>
        </div>

        <div className="leaderboard-container">
          {/* Podium Section for Top 3 */}
          <div className="podium-section">
            <h3>🎖️ Top Performers</h3>
            <div className="podium">
              {leaderboard.slice(0, 3).map((user, index) => (
                <div 
                  key={index} 
                  className={`podium-item ${getRankClass(index)} ${animateItems ? 'animate' : ''}`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="podium-rank">{getRankEmoji(index)}</div>
                  <div className="podium-avatar">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="podium-name">{user.name}</div>
                  <div className="podium-amount">${user.donations.toLocaleString()}</div>
                  <div className="podium-base">
                    <span className="rank-number">#{index + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Full Leaderboard */}
          <div className="leaderboard-list-section">
            <h3>📊 Complete Rankings</h3>
            <div className="leaderboard-list">
              {leaderboard.map((user, index) => (
                <div 
                  key={index} 
                  className={`leaderboard-item ${getRankClass(index)} ${animateItems ? 'animate' : ''}`}
                  style={{ animationDelay: `${(index + 3) * 0.1}s` }}
                >
                  <div className="item-left">
                    <div className="rank-container">
                      <span className="rank-emoji">{getRankEmoji(index)}</span>
                      <span className="rank-number">#{index + 1}</span>
                    </div>
                    <div className="user-avatar">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="user-info">
                      <span className="user-name">{user.name}</span>
                      <span className="user-progress">
                        {calculateProgress(user.donations, maxDonation).toFixed(1)}% of top performer
                      </span>
                    </div>
                  </div>
                  
                  <div className="item-center">
                    <div className="progress-container">
                      <div className="progress-bar">
                        <div 
                          className="progress-fill"
                          style={{ width: `${calculateProgress(user.donations, maxDonation)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="item-right">
                    <div className="amount-container">
                      <span className="amount">${user.donations.toLocaleString()}</span>
                      <span className="amount-label">raised</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievement Section */}
          <div className="achievements-section">
            <h3>🎯 Milestones</h3>
            <div className="achievements-grid">
              <div className="achievement">
                <div className="achievement-icon">🚀</div>
                <div className="achievement-text">
                  <strong>Rising Star</strong>
                  <p>First $1,000 raised</p>
                </div>
              </div>
              <div className="achievement">
                <div className="achievement-icon">⭐</div>
                <div className="achievement-text">
                  <strong>Super Contributor</strong>
                  <p>$2,500+ raised</p>
                </div>
              </div>
              <div className="achievement">
                <div className="achievement-icon">👑</div>
                <div className="achievement-text">
                  <strong>Champion</strong>
                  <p>Top 3 performer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
