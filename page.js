'use client'; 

import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

export default function LoginPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
const [selectedRole, setSelectedRole] = useState(null); 
const router = useRouter();

  const handleLogin = () => {
    if (selectedRole === 'Alumni') {
      router.push('/alumni');
    } else if (selectedRole === 'PC') {
      router.push('/pc'); 
    } else {
      alert("Please choose what to log in as.");
    }
  };
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    
  };

  return (
    <div className="login-body">
      <button onClick={toggleTheme} className="floating-theme-btn">
        {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <div className="login-wrapper">
        <div className="split-layout-container">
          
          <div className="info-section">
            <div className="brand-header">
              <img src="/cdm-logo.png" alt="CDM Logo" className="school-logo-large" />
            </div>
            <h1 className="welcome-title">Welcome to<br />CDM-OBE !</h1>
            <div className="accent-line"></div>
            <p className="system-description">
              The CDM-OBE is a Centralized Outcome-Based Education Management System designed to track student progress, map course outcomes, and gather vital evaluations from our Alumni and Industry Partners.
            </p>
            <button className="learn-more-btn">Learn More</button>
            <div className="powered-by-logo-container">
    <p className="pythons-credit">Powered by the CDM Pythons</p>
    <img src="/cpe-logo.png" alt="CpE Logo" className="cpe-logo-small" />
</div>
          </div>

          <div className="login-section">
            <div className="login-card">
              <div className="card-header">
                <h2>Log In</h2>
                <p>Authorized personnel login only.</p>
              </div>

              <form className="login-form">
                <div className="form-group">
                  <label>Email / Student ID</label>
                  <input type="text" placeholder="Enter your ID or Email" />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input type="password" placeholder="Enter your password" />
                </div>
                
                <div className="role-selection">
                    <p>Log in as:</p>
                    <div className="role-btns">
    <button 
        type="button" 
        className={`role-btn ${selectedRole === 'PC' ? 'active' : ''}`}
        onClick={() => setSelectedRole(selectedRole === 'PC' ? null : 'PC')}
    >
        Program Chair
    </button>
    
    <button 
        type="button" 
        className={`role-btn ${selectedRole === 'Alumni' ? 'active' : ''}`}
        onClick={() => setSelectedRole(selectedRole === 'Alumni' ? null : 'Alumni')}
    >
        Alumni
    </button>
</div>
                </div>

                <button type="button" onClick={handleLogin} className="login-btn">Log In</button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
