import React from 'react';
import './Modal.css';

const AnalyticsModal = ({ onClose, chargers = [] }) => {
  const totalEarnings = chargers.reduce((sum, c) => sum + (c.earnings || 0), 0);
  const totalSessions = chargers.reduce((sum, c) => sum + (c.totalSessions || 0), 0);
  const activeChargers = chargers.filter(c => c.status === 'active').length;
  const avgPrice = chargers.reduce((sum, c) => sum + (c.pricePerHour || 0), 0) / (chargers.length || 1);
  const mostProfitable = chargers.length > 0 ? 
    chargers.reduce((max, c) => (c.earnings > max.earnings ? c : max), chargers[0]) : null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content wide" onClick={(e) => e.stopPropagation()}>
        <h3>📊 Analytics Dashboard</h3>
        
        <div className="analytics-grid">
          <div className="analytics-card">
            <h4>💰 Revenue</h4>
            <p className="stat">Total: {totalEarnings.toFixed(2)} ETH</p>
            <p className="stat">Monthly: {totalEarnings.toFixed(2)} ETH</p>
            <p className="trend up">Active: {activeChargers} chargers</p>
          </div>
          
          <div className="analytics-card">
            <h4>⚡ Usage</h4>
            <p className="stat">Active: {activeChargers}/{chargers.length} chargers</p>
            <p className="stat">Total Sessions: {totalSessions}</p>
            <p>Avg Price: {avgPrice.toFixed(3)} ETH/hr</p>
          </div>
          
          <div className="analytics-card">
            <h4>🏆 Top Performers</h4>
            {mostProfitable && (
              <>
                <p>1. {mostProfitable.name} - {mostProfitable.earnings?.toFixed(2) || 0} ETH</p>
                <p>2. {chargers[1]?.name || 'N/A'} - {chargers[1]?.earnings?.toFixed(2) || 0} ETH</p>
                <p>3. {chargers[2]?.name || 'N/A'} - {chargers[2]?.earnings?.toFixed(2) || 0} ETH</p>
              </>
            )}
          </div>
          
          <div className="analytics-card">
            <h4>📍 Top Locations</h4>
            <ul>
              {chargers.slice(0, 3).map((charger, index) => (
                <li key={charger.id}>🏆 {charger.location}</li>
              ))}
              {chargers.length === 0 && <li>No chargers yet</li>}
            </ul>
          </div>
        </div>
        
        <div className="chart-placeholder">
          <p>📈 Earnings by Charger</p>
          {chargers.map(charger => (
            <div key={charger.id} style={{marginBottom: '1rem'}}>
              <strong>{charger.name}</strong>
              <div style={{
                width: '100%',
                height: '30px',
                background: '#f0f0f0',
                borderRadius: '4px',
                overflow: 'hidden',
                marginTop: '0.5rem'
              }}>
                <div style={{
                  width: totalEarnings > 0 ? `${(charger.earnings / totalEarnings) * 100}%` : '0%',
                  height: '100%',
                  background: '#3498db',
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: '10px',
                  color: 'white',
                  fontSize: '12px'
                }}>
                  {charger.earnings?.toFixed(2) || 0} ETH
                </div>
              </div>
            </div>
          ))}
          {chargers.length === 0 && <p>No data available yet</p>}
        </div>
        
        <div className="modal-actions">
          <button className="cancel-btn" onClick={onClose}>
            Close
          </button>
          <button className="submit-btn" onClick={() => alert('Exporting analytics data...')}>
            📥 Export Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsModal;