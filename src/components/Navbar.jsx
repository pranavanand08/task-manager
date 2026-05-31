import React from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/components.css';

const Navbar = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  // Get initials for profile avatar
  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <nav className="navbar" id="app-navbar">
      <div className="nav-brand">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
        <span>TaskFlow</span>
      </div>

      <div className="nav-profile">
        <div className="profile-info">
          <div className="profile-avatar">{getInitials(user.name)}</div>
          <span className="profile-name">{user.name}</span>
        </div>
        
        <button onClick={logout} className="logout-btn" title="Logout" id="logout-button">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
