import React from 'react';
import '../styles/components.css';

const Loader = ({ text = 'Loading...' }) => {
  return (
    <div className="loader-overlay">
      <div className="loader-container">
        <div className="spinner"></div>
        <p className="loader-text">{text}</p>
      </div>
    </div>
  );
};

export default Loader;
