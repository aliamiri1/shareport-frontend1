import React from 'react';
import './ChargerList.css';

const ChargerList = ({ chargers, onBookCharger, onPay, onUnlock, onEndSession }) => {
  // Sample data
  const sampleChargers = [
    { id: 1, name: 'Charger A', location: 'Downtown', status: 'available', price: '0.05 ETH/hr' },
    { id: 2, name: 'Charger B', location: 'Mall', status: 'available', price: '0.04 ETH/hr' },
    { id: 3, name: 'Charger C', location: 'Airport', status: 'reserved', price: '0.06 ETH/hr' },
    { id: 4, name: 'Charger D', location: 'Hotel', status: 'available', price: '0.03 ETH/hr' },
  ];

  const chargersToDisplay = chargers || sampleChargers;
  const bookedCharger = chargersToDisplay.find(c => c.status === 'booked');

  return (
    <div className="charger-list">
      <h2>Available Chargers</h2>
      
      {bookedCharger ? (
        <div className="active-session">
          <h3>Active Session</h3>
          <div className="charger-card active">
            <h4>{bookedCharger.name}</h4>
            <p>📍 {bookedCharger.location}</p>
            <p>💰 {bookedCharger.price}</p>
            <div className="charger-actions">
              <button onClick={onUnlock} className="btn unlock-btn">
                🔓 Unlock Charger
              </button>
              <button onClick={onEndSession} className="btn end-btn">
                ⏹️ End Session
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="charger-grid">
            {chargersToDisplay.map(charger => (
              <div key={charger.id} className={`charger-card ${charger.status}`}>
                <h4>{charger.name}</h4>
                <p>📍 {charger.location}</p>
                <p>💰 {charger.price}</p>
                <p className={`status ${charger.status}`}>
                  {charger.status === 'available' ? '✅ Available' : '⏳ Reserved'}
                </p>
                
                {charger.status === 'available' ? (
                  <button 
                    onClick={() => onBookCharger(charger)}
                    className="btn book-btn"
                  >
                    🚗 Book Now
                  </button>
                ) : (
                  <button className="btn disabled-btn" disabled>
                    Reserved
                  </button>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ChargerList;