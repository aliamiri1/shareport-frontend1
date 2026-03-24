import React, { useState, useEffect } from 'react';
import './FindChargers.css';

const FindChargers = () => {
  const [chargers, setChargers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchChargers();
  }, []);

  const fetchChargers = async () => {
    try {
      // Mock data for available chargers
      const mockData = [
        { id: 1, name: 'Charger A', location: 'Downtown', price: 0.05, status: 'available', owner: 'John D.', rating: 4.8 },
        { id: 2, name: 'Charger B', location: 'Mall', price: 0.04, status: 'available', owner: 'Sarah M.', rating: 4.5 },
        { id: 3, name: 'Charger C', location: 'Airport', price: 0.06, status: 'reserved', owner: 'Mike R.', rating: 4.9 },
        { id: 4, name: 'Charger D', location: 'Hotel', price: 0.07, status: 'available', owner: 'Emma W.', rating: 4.7 },
      ];
      
      setChargers(mockData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching chargers:', error);
      setLoading(false);
    }
  };

  const handleBookNow = (charger) => {
    // Handle booking logic
    alert(`Booking ${charger.name} at ${charger.location} for ${charger.price} ETH/hr`);
  };

  const filteredChargers = chargers.filter(charger => {
    const matchesSearch = charger.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          charger.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || charger.status === filter;
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return <div className="loading">Loading available chargers...</div>;
  }

  return (
    <div className="find-chargers-container">
      <h1>Find Available Chargers</h1>
      
      <div className="search-filters">
        <input
          type="text"
          placeholder="Search by name or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={filter === 'available' ? 'active' : ''} 
            onClick={() => setFilter('available')}
          >
            Available
          </button>
          <button 
            className={filter === 'reserved' ? 'active' : ''} 
            onClick={() => setFilter('reserved')}
          >
            Reserved
          </button>
        </div>
      </div>

      <div className="chargers-grid">
        {filteredChargers.length > 0 ? (
          filteredChargers.map(charger => (
            <div key={charger.id} className="charger-card">
              <h3>{charger.name}</h3>
              <p className="location">📍 {charger.location}</p>
              <p className="owner">👤 Owner: {charger.owner}</p>
              <p className="rating">⭐ {charger.rating}/5</p>
              <p className="price">{charger.price} ETH/hr</p>
              <p className={`status ${charger.status}`}>
                {charger.status === 'available' ? '✅ Available' : '🔒 Reserved'}
              </p>
              <button 
                onClick={() => handleBookNow(charger)}
                disabled={charger.status === 'reserved'}
                className={charger.status === 'available' ? 'book-btn' : 'book-btn disabled'}
              >
                {charger.status === 'available' ? 'Book Now' : 'Not Available'}
              </button>
            </div>
          ))
        ) : (
          <p className="no-results">No chargers found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default FindChargers;