import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <h2>Intern Portal</h2>
        </div>
        <div className="nav-links">
          <Link 
            to="/dashboard" 
            className={location.pathname === '/dashboard' ? 'nav-link active' : 'nav-link'}
          >
            Dashboard
          </Link>
          <Link 
            to="/leaderboard" 
            className={location.pathname === '/leaderboard' ? 'nav-link active' : 'nav-link'}
          >
            Leaderboard
          </Link>
          <Link 
            to="/login" 
            className="nav-link logout"
            onClick={() => console.log('Logout clicked')}
          >
            Logout
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
