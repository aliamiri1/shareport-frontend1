import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Navigation from './components/Navigation';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import FindChargers from './pages/FindChargers';
import MyChargers from './pages/MyChargers';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState('driver');

  const handleLogin = (type) => {
    setIsLoggedIn(true);
    setUserType(type);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType('driver');
  };

  const handleRegister = (type) => {
    // For demo - automatically login after registration
    setIsLoggedIn(true);
    setUserType(type);
  };

  return (
    <Router>
      <div className="App">
        <Navigation 
          isLoggedIn={isLoggedIn}
          userType={userType}
          onLogout={handleLogout}
        />
        
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={
            !isLoggedIn ? (
              <Login onLogin={handleLogin} />
            ) : (
              <Navigate to={`/${userType}`} />
            )
          } />
          
          <Route path="/register" element={
            !isLoggedIn ? (
              <Register onRegister={handleRegister} />
            ) : (
              <Navigate to={`/${userType}`} />
            )
          } />
          
          {/* Dashboard Routes */}
          <Route path="/driver" element={
            isLoggedIn && userType === 'driver' ? (
              <Dashboard type="driver" />
            ) : (
              <Navigate to="/login" />
            )
          } />
          
          <Route path="/owner" element={
            isLoggedIn && userType === 'owner' ? (
              <Dashboard type="owner" />
            ) : (
              <Navigate to="/login" />
            )
          } />
          
          {/* Driver Chargers Route */}
          <Route path="/driver/chargers" element={
            isLoggedIn && userType === 'driver' ? (
              <FindChargers />
            ) : (
              <Navigate to="/login" />
            )
          } />
          
          {/* Owner Chargers Route */}
          <Route path="/owner/chargers" element={
            isLoggedIn && userType === 'owner' ? (
              <MyChargers />
            ) : (
              <Navigate to="/login" />
            )
          } />
          
          {/* Home Route */}
          <Route path="/" element={
            <div className="home">
              <h1>⚡ Welcome to Share Port Network</h1>
              <p>Book EV chargers instantly with crypto payments</p>
              {!isLoggedIn ? (
                <div className="home-buttons">
                  <Link to="/login" className="btn">Login</Link>
                  <Link to="/register" className="btn secondary">Register</Link>
                </div>
              ) : (
                <Link to={`/${userType}`} className="btn">
                  Go to {userType === 'driver' ? 'Driver' : 'Owner'} Dashboard
                </Link>
              )}
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;