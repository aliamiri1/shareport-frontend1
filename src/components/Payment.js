import React, { useState } from 'react';
import './Payment.css';

const Payment = ({ charger, onPaymentComplete, onCancel }) => {
  const [isPaying, setIsPaying] = useState(false);

  const handleMetaMaskPay = () => {
    setIsPaying(true);
    // Simulate MetaMask payment
    setTimeout(() => {
      setIsPaying(false);
      onPaymentComplete();
      alert('Payment successful via MetaMask!');
    }, 2000);
  };

  return (
    <div className="payment-modal">
      <div className="payment-content">
        <h3>⚡ Payment Required</h3>
        
        <div className="payment-details">
          <p><strong>Charger:</strong> {charger?.name || "Charger A"}</p>
          <p><strong>Location:</strong> {charger?.location || "Downtown"}</p>
          <p><strong>Price:</strong> {charger?.price || "0.05 ETH/hr"}</p>
          <p><strong>Duration:</strong> 1 hour (estimated)</p>
          <p className="total"><strong>Total:</strong> {charger?.price?.split('/')[0] || "0.05"} ETH</p>
        </div>

        <div className="payment-methods">
          <h4>Select Payment Method:</h4>
          
          <button 
            onClick={handleMetaMaskPay}
            disabled={isPaying}
            className="metamask-btn"
          >
            {isPaying ? 'Processing...' : '🦊 Pay with MetaMask'}
          </button>
          
          <p className="wallet-note">
            Ensure MetaMask is installed and connected
          </p>
        </div>

        <div className="payment-actions">
          <button onClick={onCancel} className="cancel-btn">
            Cancel Booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;