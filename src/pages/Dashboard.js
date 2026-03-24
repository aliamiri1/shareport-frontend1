import React, { useState, useEffect } from 'react';
import ChargerList from '../components/ChargerList';
import Payment from '../components/Payment';
import AddChargerModal from '../components/AddChargerModal';
import WithdrawModal from '../components/WithdrawModal';
import AnalyticsModal from '../components/AnalyticsModal';
import './Dashboard.css';

const Dashboard = ({ type }) => {
  const [showPayment, setShowPayment] = useState(false);
  const [showAddCharger, setShowAddCharger] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showBookings, setShowBookings] = useState(false);
  const [showPaymentHistory, setShowPaymentHistory] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedCharger, setSelectedCharger] = useState(null);
  const [selectedChargerForWithdraw, setSelectedChargerForWithdraw] = useState(null);
  const [hasPaid, setHasPaid] = useState(false);
  const [activeCharger, setActiveCharger] = useState(null);
  const [ownerChargers, setOwnerChargers] = useState([]);
  const [totalEarnings, setTotalEarnings] = useState(0);
  
  // Driver state
  const [bookings, setBookings] = useState([]);
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [driverSettings, setDriverSettings] = useState({
    email: 'driver@example.com',
    notifications: true,
    preferredPayment: 'ETH'
  });

  // Load chargers from localStorage on component mount
  useEffect(() => {
    if (type === 'owner') {
      loadChargersFromStorage();
    } else if (type === 'driver') {
      loadDriverData();
    }
  }, [type]);

  const loadDriverData = () => {
    // Load bookings from localStorage
    const savedBookings = localStorage.getItem('driverBookings');
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }
    
    // Load payment history
    const savedPayments = localStorage.getItem('driverPayments');
    if (savedPayments) {
      setPaymentHistory(JSON.parse(savedPayments));
    }
    
    // Load settings
    const savedSettings = localStorage.getItem('driverSettings');
    if (savedSettings) {
      setDriverSettings(JSON.parse(savedSettings));
    }
  };

  const loadChargersFromStorage = () => {
    const savedChargers = localStorage.getItem('ownerChargers');
    if (savedChargers) {
      const chargers = JSON.parse(savedChargers);
      setOwnerChargers(chargers);
      calculateTotalEarnings(chargers);
    } else {
      // Default mock data
      const defaultChargers = [
        { 
          id: 1, 
          name: 'Downtown Fast Charger', 
          location: '123 Main St, Downtown', 
          pricePerHour: 0.05,
          connectorType: 'Type 2',
          maxPower: '22',
          status: 'active', 
          earnings: 1.25,
          totalSessions: 25,
          lastActive: '2024-03-23'
        },
        { 
          id: 2, 
          name: 'Mall EV Station', 
          location: 'City Mall, Level 2', 
          pricePerHour: 0.04,
          connectorType: 'CCS',
          maxPower: '50',
          status: 'idle', 
          earnings: 0.85,
          totalSessions: 17,
          lastActive: '2024-03-22'
        },
        { 
          id: 3, 
          name: 'Airport Express', 
          location: 'International Airport', 
          pricePerHour: 0.06,
          connectorType: 'CHAdeMO',
          maxPower: '150',
          status: 'maintenance', 
          earnings: 2.45,
          totalSessions: 41,
          lastActive: '2024-03-20'
        },
      ];
      setOwnerChargers(defaultChargers);
      localStorage.setItem('ownerChargers', JSON.stringify(defaultChargers));
      calculateTotalEarnings(defaultChargers);
    }
  };

  const calculateTotalEarnings = (chargers) => {
    const total = chargers.reduce((sum, charger) => sum + (charger.earnings || 0), 0);
    setTotalEarnings(total);
  };

  const handleAddCharger = (chargerData) => {
    const newCharger = {
      id: Date.now(),
      name: chargerData.name,
      location: chargerData.location,
      pricePerHour: parseFloat(chargerData.pricePerHour),
      connectorType: chargerData.connectorType,
      maxPower: chargerData.maxPower,
      status: 'idle',
      earnings: 0,
      totalSessions: 0,
      lastActive: new Date().toISOString().split('T')[0]
    };
    
    const updatedChargers = [...ownerChargers, newCharger];
    setOwnerChargers(updatedChargers);
    localStorage.setItem('ownerChargers', JSON.stringify(updatedChargers));
    calculateTotalEarnings(updatedChargers);
    setShowAddCharger(false);
  };

  const handleWithdrawClick = () => {
    if (totalEarnings === 0) {
      alert('No earnings available to withdraw');
      return;
    }
    const totalCharger = {
      id: 'total',
      name: 'All Chargers',
      location: 'Combined Earnings',
      earnings: totalEarnings
    };
    setSelectedChargerForWithdraw(totalCharger);
    setShowWithdraw(true);
  };

  const handleWithdrawFromCharger = (charger) => {
    if (charger.earnings === 0) {
      alert('No earnings available for this charger');
      return;
    }
    setSelectedChargerForWithdraw(charger);
    setShowWithdraw(true);
  };

  const handleConfirmWithdraw = (amount, address) => {
    if (selectedChargerForWithdraw.id === 'total') {
      const updatedChargers = ownerChargers.map(charger => ({
        ...charger,
        earnings: 0
      }));
      setOwnerChargers(updatedChargers);
      localStorage.setItem('ownerChargers', JSON.stringify(updatedChargers));
      setTotalEarnings(0);
    } else {
      const updatedChargers = ownerChargers.map(charger =>
        charger.id === selectedChargerForWithdraw.id
          ? { ...charger, earnings: parseFloat((charger.earnings - amount).toFixed(4)) }
          : charger
      );
      setOwnerChargers(updatedChargers);
      localStorage.setItem('ownerChargers', JSON.stringify(updatedChargers));
      calculateTotalEarnings(updatedChargers);
    }
    
    setShowWithdraw(false);
    setSelectedChargerForWithdraw(null);
    alert(`✅ Successfully withdrew ${amount} ETH to ${address.slice(0, 6)}...${address.slice(-4)}`);
  };

  // Driver functions
  const handleBookCharger = (charger) => {
    setSelectedCharger(charger);
    setShowPayment(true);
  };

  const handlePaymentComplete = () => {
    const newBooking = {
      id: Date.now(),
      charger: selectedCharger,
      date: new Date().toISOString(),
      amount: selectedCharger.pricePerHour,
      status: 'active',
      sessionId: `SESS-${Math.random().toString(36).substr(2, 8).toUpperCase()}`
    };
    
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('driverBookings', JSON.stringify(updatedBookings));
    
    const newPayment = {
      id: Date.now(),
      charger: selectedCharger.name,
      location: selectedCharger.location,
      amount: selectedCharger.pricePerHour,
      date: new Date().toISOString(),
      transactionId: `TX-${Math.random().toString(36).substr(2, 10).toUpperCase()}`
    };
    
    const updatedPayments = [...paymentHistory, newPayment];
    setPaymentHistory(updatedPayments);
    localStorage.setItem('driverPayments', JSON.stringify(updatedPayments));
    
    setHasPaid(true);
    setShowPayment(false);
    setActiveCharger(selectedCharger);
  };

  const handleUnlockCharger = () => {
    alert(`🔓 Unlocking ${activeCharger?.name}...\nPlease connect your vehicle now.`);
  };

  const handleEndSession = () => {
    const updatedBookings = bookings.map(booking =>
      booking.id === bookings.find(b => b.charger.id === activeCharger?.id)?.id
        ? { ...booking, status: 'completed', endTime: new Date().toISOString() }
        : booking
    );
    setBookings(updatedBookings);
    localStorage.setItem('driverBookings', JSON.stringify(updatedBookings));
    
    alert('✅ Session ended. Charger locked and available again.');
    setHasPaid(false);
    setActiveCharger(null);
    setSelectedCharger(null);
  };

  const getAvailableChargers = () => {
    const savedChargers = localStorage.getItem('ownerChargers');
    if (savedChargers) {
      const allChargers = JSON.parse(savedChargers);
      return allChargers.filter(charger => charger.status === 'active' || charger.status === 'idle');
    }
    return [];
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return '#2ecc71';
      case 'idle': return '#f39c12';
      case 'maintenance': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'active': return '⚡';
      case 'idle': return '⏸️';
      case 'maintenance': return '🔧';
      default: return '❓';
    }
  };

  // Driver Dashboard
  if (type === 'driver') {
    const availableChargers = getAvailableChargers();
    
    return (
      <div className="dashboard driver-dashboard">
        <h1>🚗 Driver Dashboard</h1>
        
        {/* Modals */}
        {showPayment && selectedCharger && (
          <Payment
            charger={selectedCharger}
            onPaymentComplete={handlePaymentComplete}
            onCancel={() => setShowPayment(false)}
          />
        )}
        
        {showBookings && (
          <div className="modal-overlay" onClick={() => setShowBookings(false)}>
            <div className="modal-content wide" onClick={(e) => e.stopPropagation()}>
              <h3>📋 My Bookings</h3>
              {bookings.length === 0 ? (
                <p>No bookings yet. Start by booking a charger!</p>
              ) : (
                <div className="bookings-list">
                  {bookings.map(booking => (
                    <div key={booking.id} className="booking-card">
                      <h4>{booking.charger.name}</h4>
                      <p>📍 {booking.charger.location}</p>
                      <p>💰 Amount: {booking.amount} ETH</p>
                      <p>📅 Date: {new Date(booking.date).toLocaleString()}</p>
                      <p>Status: <span className={`status-${booking.status}`}>{booking.status}</span></p>
                      {booking.sessionId && <p>🆔 Session: {booking.sessionId}</p>}
                    </div>
                  ))}
                </div>
              )}
              <div className="modal-actions">
                <button className="cancel-btn" onClick={() => setShowBookings(false)}>Close</button>
              </div>
            </div>
          </div>
        )}
        
        {showPaymentHistory && (
          <div className="modal-overlay" onClick={() => setShowPaymentHistory(false)}>
            <div className="modal-content wide" onClick={(e) => e.stopPropagation()}>
              <h3>💰 Payment History</h3>
              {paymentHistory.length === 0 ? (
                <p>No payment history yet.</p>
              ) : (
                <div className="payments-list">
                  <table className="payments-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Charger</th>
                        <th>Location</th>
                        <th>Amount</th>
                        <th>Transaction ID</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paymentHistory.map(payment => (
                        <tr key={payment.id}>
                          <td>{new Date(payment.date).toLocaleDateString()}</td>
                          <td>{payment.charger}</td>
                          <td>{payment.location}</td>
                          <td>{payment.amount} ETH</td>
                          <td><code>{payment.transactionId}</code></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <div className="modal-actions">
                <button className="cancel-btn" onClick={() => setShowPaymentHistory(false)}>Close</button>
              </div>
            </div>
          </div>
        )}
        
        {showSettings && (
          <div className="modal-overlay" onClick={() => setShowSettings(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h3>⚙️ Settings</h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                localStorage.setItem('driverSettings', JSON.stringify(driverSettings));
                alert('Settings saved successfully!');
                setShowSettings(false);
              }}>
                <div className="form-group">
                  <label>Email Address:</label>
                  <input
                    type="email"
                    value={driverSettings.email}
                    onChange={(e) => setDriverSettings({...driverSettings, email: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={driverSettings.notifications}
                      onChange={(e) => setDriverSettings({...driverSettings, notifications: e.target.checked})}
                    />
                    Enable Email Notifications
                  </label>
                </div>
                <div className="form-group">
                  <label>Preferred Payment Method:</label>
                  <select
                    value={driverSettings.preferredPayment}
                    onChange={(e) => setDriverSettings({...driverSettings, preferredPayment: e.target.value})}
                  >
                    <option value="ETH">Ethereum (ETH)</option>
                    <option value="USDC">USDC</option>
                    <option value="DAI">DAI</option>
                  </select>
                </div>
                <div className="modal-actions">
                  <button type="button" className="cancel-btn" onClick={() => setShowSettings(false)}>Cancel</button>
                  <button type="submit" className="submit-btn">Save Settings</button>
                </div>
              </form>
            </div>
          </div>
        )}
        
        {/* Active Session */}
        {hasPaid && activeCharger && (
          <div className="active-session">
            <h3>🔋 Active Charging Session</h3>
            <div className="session-card">
              <h4>{activeCharger.name}</h4>
              <p>📍 {activeCharger.location}</p>
              <p>⚡ Power: {activeCharger.maxPower} kW</p>
              <p>🔌 Connector: {activeCharger.connectorType}</p>
              <div className="session-actions">
                <button className="action-btn primary" onClick={handleUnlockCharger}>
                  🔓 Unlock Charger
                </button>
                <button className="action-btn danger" onClick={handleEndSession}>
                  ⏹️ End Session
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Available Chargers */}
        <div className="available-chargers">
          <h2>Available Chargers</h2>
          {availableChargers.length === 0 ? (
            <p>No chargers available at the moment. Please check back later.</p>
          ) : (
            <div className="chargers-grid">
              {availableChargers.map(charger => (
                <div key={charger.id} className="charger-card">
                  <h3>{charger.name}</h3>
                  <p>📍 {charger.location}</p>
                  <p>🔌 {charger.connectorType} | ⚡ {charger.maxPower} kW</p>
                  <p className="price">{charger.pricePerHour} ETH/hr</p>
                  <p className="status available">✅ Available</p>
                  <button 
                    className="book-btn"
                    onClick={() => handleBookCharger(charger)}
                  >
                    Book Now
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="dashboard-actions">
          <button className="action-btn" onClick={() => setShowBookings(true)}>
            📋 My Bookings ({bookings.length})
          </button>
          <button className="action-btn" onClick={() => setShowPaymentHistory(true)}>
            💰 Payment History ({paymentHistory.length})
          </button>
          <button className="action-btn" onClick={() => setShowSettings(true)}>
            ⚙️ Settings
          </button>
        </div>
      </div>
    );
  }

  // Owner Dashboard
  return (
    <div className="dashboard">
      <h1>🏠 Owner Dashboard</h1>
      
      {/* Modals */}
      {showAddCharger && (
        <AddChargerModal
          onClose={() => setShowAddCharger(false)}
          onAdd={handleAddCharger}
        />
      )}
      
      {showWithdraw && selectedChargerForWithdraw && (
        <WithdrawModal
          charger={selectedChargerForWithdraw}
          onClose={() => {
            setShowWithdraw(false);
            setSelectedChargerForWithdraw(null);
          }}
          onConfirm={handleConfirmWithdraw}
        />
      )}
      
      {showAnalytics && (
        <AnalyticsModal
          onClose={() => setShowAnalytics(false)}
          chargers={ownerChargers}
        />
      )}
      
      <div className="owner-stats">
        <div className="stat-card">
          <h3>Total Chargers</h3>
          <p className="stat-number">{ownerChargers.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Earnings</h3>
          <p className="stat-number">{totalEarnings.toFixed(2)} ETH</p>
        </div>
        <div className="stat-card">
          <h3>Active Sessions</h3>
          <p className="stat-number">{ownerChargers.filter(c => c.status === 'active').length}</p>
        </div>
      </div>
      
      <div className="owner-actions">
        <button 
          className="owner-btn primary"
          onClick={() => setShowAddCharger(true)}
        >
          ➕ Add New Charger
        </button>
        
        <button 
          className="owner-btn secondary"
          onClick={handleWithdrawClick}
          disabled={totalEarnings === 0}
        >
          💰 Withdraw All Earnings ({totalEarnings.toFixed(2)} ETH)
        </button>
        
        <button 
          className="owner-btn"
          onClick={() => setShowAnalytics(true)}
        >
          📊 View Analytics
        </button>
      </div>

      {/* Owner Chargers List */}
      <div className="owner-chargers">
        <h3>Your Chargers ({ownerChargers.length})</h3>
        <div className="charger-grid">
          {ownerChargers.map(charger => (
            <div key={charger.id} className="charger-card">
              <h4>{charger.name}</h4>
              <p>📍 {charger.location}</p>
              <p>🔌 {charger.connectorType} | ⚡ {charger.maxPower} kW</p>
              <p>💰 Earned: {charger.earnings?.toFixed(2) || '0.00'} ETH</p>
              <p>⚡ Total Sessions: {charger.totalSessions || 0}</p>
              <p>Status: 
                <span style={{
                  color: getStatusColor(charger.status),
                  fontWeight: 'bold',
                  marginLeft: '0.5rem'
                }}>
                  {getStatusIcon(charger.status)} {charger.status === 'active' ? 'Active' : 
                   charger.status === 'idle' ? 'Idle' : 'Maintenance'}
                </span>
              </p>
              <div style={{display: 'flex', gap: '0.5rem', marginTop: '1rem'}}>
                <button 
                  className="btn book-btn"
                  onClick={() => handleWithdrawFromCharger(charger)}
                  disabled={charger.earnings === 0}
                  style={{flex: 1}}
                >
                  💰 Withdraw {charger.earnings > 0 ? `${charger.earnings.toFixed(2)} ETH` : 'Earnings'}
                </button>
                <button 
                  className="btn end-btn"
                  onClick={() => alert(`📊 Analytics for ${charger.name}\n\nTotal Earnings: ${charger.earnings?.toFixed(2) || 0} ETH\nTotal Sessions: ${charger.totalSessions || 0}\nLast Active: ${charger.lastActive || 'N/A'}`)}
                  style={{flex: 1}}
                >
                  📊 Stats
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;