import React, { useState } from 'react';
import './Modal.css';

const AddChargerModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    pricePerHour: '',
    connectorType: 'Type 2',
    maxPower: '22'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    alert(`✅ Charger "${formData.name}" added successfully!`);
    onClose();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>➕ Add New Charger</h3>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Charger Name:</label>
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Downtown Fast Charger"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Location:</label>
            <input 
              type="text" 
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., 123 Main St, City"
              required
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Price per hour (ETH):</label>
              <input 
                type="number" 
                step="0.01"
                name="pricePerHour"
                value={formData.pricePerHour}
                onChange={handleChange}
                placeholder="0.05"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Max Power (kW):</label>
              <select 
                name="maxPower"
                value={formData.maxPower}
                onChange={handleChange}
              >
                <option value="7">7 kW (Slow)</option>
                <option value="22">22 kW (Fast)</option>
                <option value="50">50 kW (Rapid)</option>
                <option value="150">150 kW (Ultra-fast)</option>
              </select>
            </div>
          </div>
          
          <div className="form-group">
            <label>Connector Type:</label>
            <select 
              name="connectorType"
              value={formData.connectorType}
              onChange={handleChange}
            >
              <option value="Type 2">Type 2 (Mennekes)</option>
              <option value="CCS">CCS Combo 2</option>
              <option value="CHAdeMO">CHAdeMO</option>
              <option value="Tesla">Tesla Supercharger</option>
            </select>
          </div>
          
          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              Add Charger
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddChargerModal;