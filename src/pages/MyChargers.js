import React, { useState, useEffect } from 'react';
import AddChargerModal from '../components/AddChargerModal';
import WithdrawModal from '../components/WithdrawModal';
import './MyChargers.css';

const MyChargers = () => {
  const [chargers, setChargers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [selectedCharger, setSelectedCharger] = useState(null);
  const [totalEarnings, setTotalEarnings] = useState(0);

  useEffect(() => {
    fetchMyChargers();
  }, []);

  const fetchMyChargers = async () => {
    try {
      // Load from localStorage to stay in sync with Dashboard
      const savedChargers = localStorage.getItem('ownerChargers');
      if (savedChargers) {
        const chargers = JSON.parse(savedChargers);
        setChargers(chargers);
        const total = chargers.reduce((sum, charger) => sum + (charger.earnings || 0), 0);
        setTotalEarnings(total);
      } else {
        // Mock data if no saved data
        const mockChargers = [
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
          }
        ];
        setChargers(mockChargers);
        localStorage.setItem('ownerChargers', JSON.stringify(mockChargers));
        const total = mockChargers.reduce((sum, charger) => sum + charger.earnings, 0);
        setTotalEarnings(total);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching chargers:', error);
      setLoading(false);
    }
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
    
    const updatedChargers = [...chargers, newCharger];
    setChargers(updatedChargers);
    localStorage.setItem('ownerChargers', JSON.stringify(updatedChargers));
    const total = updatedChargers.reduce((sum, charger) => sum + charger.earnings, 0);
    setTotalEarnings(total);
    setShowAddModal(false);
    alert(`✅ Charger "${chargerData.name}" added successfully!`);
  };

  const openAddModal = () => {
    setShowAddModal(true);
  };

  const closeAddModal = () => {
    setShowAddModal(false);
  };

  const openWithdrawModal = (charger) => {
    setSelectedCharger(charger);
    setShowWithdrawModal(true);
  };

  const closeWithdrawModal = () => {
    setShowWithdrawModal(false);
    setSelectedCharger(null);
  };

  const handleConfirmWithdraw = (amount, address) => {
    const updatedChargers = chargers.map(charger => 
      charger.id === selectedCharger.id 
        ? { ...charger, earnings: parseFloat((charger.earnings - amount).toFixed(4)) }
        : charger
    );
    setChargers(updatedChargers);
    localStorage.setItem('ownerChargers', JSON.stringify(updatedChargers));
    
    const newTotal = updatedChargers.reduce((sum, charger) => sum + charger.earnings, 0);
    setTotalEarnings(newTotal);
    
    closeWithdrawModal();
    alert(`✅ Successfully withdrew ${amount} ETH to ${address.slice(0, 6)}...${address.slice(-4)}`);
  };

  const toggleChargerStatus = (chargerId) => {
    const updatedChargers = chargers.map(charger =>
      charger.id === chargerId
        ? { ...charger, status: charger.status === 'active' ? 'inactive' : 'active' }
        : charger
    );
    setChargers(updatedChargers);
    localStorage.setItem('ownerChargers', JSON.stringify(updatedChargers));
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
      case 'active': return '🟢';
      case 'idle': return '⏸️';
      case 'maintenance': return '🔧';
      default: return '❓';
    }
  };

  if (loading) {
    return <div className="loading">Loading your chargers...</div>;
  }

  return (
    <div className="my-chargers-container">
      <div className="header-section">
        <h1>My Chargers</h1>
        <button className="add-charger-btn" onClick={openAddModal}>
          + Add New Charger
        </button>
      </div>

      <div className="earnings-summary">
        <div className="summary-card">
          <h3>Total Earnings</h3>
          <p className="total-earnings">{totalEarnings.toFixed(2)} ETH</p>
        </div>
        <div className="summary-card">
          <h3>Active Chargers</h3>
          <p className="active-count">{chargers.filter(c => c.status === 'active').length}</p>
        </div>
        <div className="summary-card">
          <h3>Total Sessions</h3>
          <p className="total-sessions">{chargers.reduce((sum, c) => sum + (c.totalSessions || 0), 0)}</p>
        </div>
      </div>

      <div className="chargers-list">
        {chargers.length > 0 ? (
          chargers.map(charger => (
            <div key={charger.id} className="charger-card">
              <div className="charger-header">
                <h3>{charger.name}</h3>
                <div className={`status-badge ${charger.status}`}>
                  {getStatusIcon(charger.status)} {charger.status === 'active' ? 'Active' : 
                   charger.status === 'idle' ? 'Idle' : 'Maintenance'}
                </div>
              </div>
              
              <div className="charger-details">
                <p><strong>📍 Location:</strong> {charger.location}</p>
                <p><strong>💰 Price:</strong> {charger.pricePerHour} ETH/hr</p>
                <p><strong>🔌 Connector:</strong> {charger.connectorType}</p>
                <p><strong>⚡ Max Power:</strong> {charger.maxPower} kW</p>
                <p><strong>📊 Available Earnings:</strong> {charger.earnings?.toFixed(2) || '0.00'} ETH</p>
                <p><strong>⚡ Total Sessions:</strong> {charger.totalSessions || 0}</p>
                <p><strong>📅 Last Active:</strong> {charger.lastActive}</p>
              </div>
              
              <div className="charger-actions">
                <button 
                  className={`status-toggle ${charger.status}`}
                  onClick={() => toggleChargerStatus(charger.id)}
                >
                  {charger.status === 'active' ? 'Deactivate' : 'Activate'}
                </button>
                <button 
                  className="withdraw-btn"
                  onClick={() => openWithdrawModal(charger)}
                  disabled={charger.earnings === 0}
                >
                  💰 Withdraw {charger.earnings > 0 ? `${charger.earnings.toFixed(2)} ETH` : 'Earnings'}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-chargers">
            <p>You don't have any chargers yet.</p>
            <button onClick={openAddModal}>Add Your First Charger</button>
          </div>
        )}
      </div>

      {/* Add Charger Modal */}
      {showAddModal && (
        <AddChargerModal
          onClose={closeAddModal}
          onAdd={handleAddCharger}
        />
      )}

      {/* Withdraw Modal */}
      {showWithdrawModal && selectedCharger && (
        <WithdrawModal
          charger={selectedCharger}
          onClose={closeWithdrawModal}
          onConfirm={handleConfirmWithdraw}
        />
      )}
    </div>
  );
};

export default MyChargers;