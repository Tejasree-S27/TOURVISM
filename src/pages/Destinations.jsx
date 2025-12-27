import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';
import { Link } from 'react-router-dom';
import { MapPin, DollarSign, Clock, Search, Filter } from 'lucide-react';
import './Destinations.css';

const Destinations = () => {
  const [listings, setListings] = useState([]);
  const [filteredListings, setFilteredListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    fetchListings();
  }, []);

  useEffect(() => {
    filterListings();
  }, [searchTerm, filterType, listings]);

  const fetchListings = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'listings'));
      const listingsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setListings(listingsData);
      setFilteredListings(listingsData);
    } catch (error) {
      console.error('Error fetching listings:', error);
    }
    setLoading(false);
  };

  const filterListings = () => {
    let filtered = listings;

    if (filterType !== 'all') {
      filtered = filtered.filter(listing => listing.type === filterType);
    }

    if (searchTerm) {
      filtered = filtered.filter(listing =>
        listing.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredListings(filtered);
  };

  if (loading) {
    return <div className="loading">Discovering amazing destinations...</div>;
  }

  return (
    <div className="destinations-page">
      <div className="destinations-hero">
        <div className="container">
          <h1>Explore Destinations</h1>
          <p>Discover amazing attractions and restaurants around the world</p>
        </div>
      </div>

      <div className="container">
        <div className="search-filter-bar">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search destinations, locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-buttons">
            <button
              className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
              onClick={() => setFilterType('all')}
            >
              <Filter size={18} />
              All
            </button>
            <button
              className={`filter-btn ${filterType === 'attraction' ? 'active' : ''}`}
              onClick={() => setFilterType('attraction')}
            >
              Attractions
            </button>
            <button
              className={`filter-btn ${filterType === 'restaurant' ? 'active' : ''}`}
              onClick={() => setFilterType('restaurant')}
            >
              Restaurants
            </button>
            <button
              className={`filter-btn ${filterType === 'hotel' ? 'active' : ''}`}
              onClick={() => setFilterType('hotel')}
            >
              Hotels
            </button>
          </div>
        </div>

        {filteredListings.length === 0 ? (
          <div className="no-results">
            <p>No destinations found matching your criteria.</p>
          </div>
        ) : (
          <div className="destinations-grid">
            {filteredListings.map((listing) => (
              <Link 
                key={listing.id} 
                to={`/destination/${listing.id}`}
                className="destination-card card"
              >
                {listing.imageUrl ? (
                  <img 
                    src={listing.imageUrl} 
                    alt={listing.name} 
                    className="destination-image"
                  />
                ) : (
                  <div className="destination-image-placeholder">
                    <MapPin size={48} />
                  </div>
                )}
                
                <div className="destination-content">
                  <div className="destination-header">
                    <h3>{listing.name}</h3>
                    <span className="destination-type">{listing.type}</span>
                  </div>

                  <p className="destination-description">
                    {listing.description.substring(0, 120)}...
                  </p>

                  <div className="destination-info">
                    <div className="info-item">
                      <MapPin size={16} />
                      <span>{listing.location}</span>
                    </div>
                    {listing.price && (
                      <div className="info-item">
                        <DollarSign size={16} />
                        <span>{listing.price}</span>
                      </div>
                    )}
                    {listing.hours && (
                      <div className="info-item">
                        <Clock size={16} />
                        <span>{listing.hours}</span>
                      </div>
                    )}
                  </div>

                  {listing.category && (
                    <div className="destination-category">
                      {listing.category}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;