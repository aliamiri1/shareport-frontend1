import React, { useState } from 'react';
import './Modal.css';

const WithdrawModal = ({ onClose, balance, charger, onConfirm }) => {
  const [amount, setAmount] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Handle both direct balance prop and charger object
  const maxAmount = charger ? charger.earnings : (balance ? parseFloat(balance) : 0);
  const chargerName = charger ? charger.name : 'Total Earnings';
  const networkFee = 0.001;
  const calculatedAmount = amount ? parseFloat(amount) : 0;
  const finalAmount = calculatedAmount > 0 ? calculatedAmount - networkFee : 0;

  const handleAmountChange = (e) => {
    let value = parseFloat(e.target.value);
    if (isNaN(value)) value = 0;
    if (value > maxAmount) value = maxAmount;
    if (value < 0) value = 0;
    setAmount(value.toString());
  };

  const setMaxAmount = () => {
    setAmount(maxAmount.toString());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    
    if (parseFloat(amount) > maxAmount) {
      alert('Amount exceeds available balance');
      return;
    }
    
    if (!walletAddress || walletAddress.length < 42) {
      alert('Please enter a valid Ethereum wallet address (starts with 0x)');
      return;
    }
    
    if (!walletAddress.startsWith('0x')) {
      alert('Please enter a valid Ethereum wallet address starting with 0x');
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate blockchain transaction
    setTimeout(() => {
      setIsProcessing(false);
      if (onConfirm) {
        onConfirm(parseFloat(amount), walletAddress);
      } else {
        alert(`✅ Successfully withdrew ${amount} ETH to ${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`);
        onClose();
      }
      setAmount('');
      setWalletAddress('');
    }, 2000);
  };

  const handleClose = () => {
    if (!isProcessing) {
      setAmount('');
      setWalletAddress('');
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>💰 Withdraw Earnings</h3>
        
        <div className="balance-info">
          <p>
            <strong>Withdraw from:</strong> {chargerName}<br />
            <strong>Available Balance:</strong> {maxAmount.toFixed(4)} ETH
          </p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Amount to withdraw (ETH):</label>
            <div className="amount-input">
              <input 
                type="number"
                step="0.001"
                min="0"
                max={maxAmount}
                value={amount}
                onChange={handleAmountChange}
                placeholder="0.0"
                disabled={isProcessing}
                required
              />
              <button 
                type="button" 
                onClick={setMaxAmount} 
                className="max-btn"
                disabled={isProcessing}
              >
                MAX
              </button>
            </div>
          </div>
          
          <div className="form-group">
            <label>Wallet Address:</label>
            <input 
              type="text"
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
              placeholder="0x742d35Cc6634C0532925a3b844Bc9e..."
              disabled={isProcessing}
              required
            />
            <small>Your Ethereum wallet address for receiving funds</small>
          </div>
          
          <div className="network-fee">
            <p>Network Fee: {networkFee} ETH</p>
            <p><strong>You'll receive:</strong> {finalAmount > 0 ? finalAmount.toFixed(4) : '0.0000'} ETH</p>
          </div>
          
          <div className="modal-actions">
            <button 
              type="button" 
              className="cancel-btn" 
              onClick={handleClose}
              disabled={isProcessing}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="submit-btn" 
              disabled={isProcessing || !amount || parseFloat(amount) <= 0}
            >
              {isProcessing ? 'Processing...' : 'Confirm Withdrawal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WithdrawModal;