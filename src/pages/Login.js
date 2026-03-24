import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('driver');
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // For demo - skip actual validation
    onLogin(userType);
    navigate(`/${userType}`);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>🔋 Share Port Login</h2>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email:</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="driver@example.com" 
              required
            />
          </div>
          
          <div className="form-group">
            <label>Password:</label>
            <input 
              type="password" 
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••" 
              required
            />
          </div>
          
          <div className="user-type-toggle">
            <button 
              type="button"
              className={userType === 'driver' ? 'active' : ''}
              onClick={() => setUserType('driver')}
            >
              👤 Driver
            </button>
            <button 
              type="button"
              className={userType === 'owner' ? 'active' : ''}
              onClick={() => setUserType('owner')}
            >
              🏠 Charger Owner
            </button>
          </div>
          
          <button type="submit" className="login-btn">
            Login as {userType === 'driver' ? 'Driver' : 'Owner'}
          </button>
          
          <p className="register-link">
            Don't have an account? <a href="/register">Register here</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;