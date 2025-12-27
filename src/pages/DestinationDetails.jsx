import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { MapPin, DollarSign, Clock, ArrowLeft, Tag } from 'lucide-react';
import './DestinationDetails.css';

const DestinationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchListing();
  }, [id]);

  const fetchListing = async () => {
    try {
      const docRef = doc(db, 'listings', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        setListing({ id: docSnap.id, ...docSnap.data() });
      } else {
        console.log('No such document!');
      }
    } catch (error) {
      console.error('Error fetching listing:', error);
    }
    setLoading(false);
  };

  if (loading) {
    return <div className="loading">Loading destination details...</div>;
  }

  if (!listing) {
    return (
      <div className="not-found">
        <h2>Destination not found</h2>
        <button className="btn btn-primary" onClick={() => navigate('/destinations')}>
          Back to Destinations
        </button>
      </div>
    );
  }

  const amenitiesList = listing.amenities ? listing.amenities.split(',').map(a => a.trim()) : [];

  return (
    <div className="destination-details">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} />
        Back
      </button>

      {listing.imageUrl && (
        <div className="detail-hero-image">
          <img src={listing.imageUrl} alt={listing.name} />
        </div>
      )}

      <div className="container">
        <div className="detail-content">
          <div className="detail-header">
            <div>
              <span className="detail-type">{listing.type}</span>
              <h1>{listing.name}</h1>
              {listing.category && (
                <p className="detail-category">
                  <Tag size={16} />
                  {listing.category}
                </p>
              )}
            </div>
          </div>

          <div className="detail-grid">
            <div className="detail-main">
              <div className="detail-section">
                <h2>About</h2>
                <p>{listing.description}</p>
              </div>

              <div className="detail-section">
                <h2>Information</h2>
                <div className="info-list">
                  <div className="info-row">
                    <MapPin size={20} />
                    <div>
                      <strong>Location</strong>
                      <p>{listing.location}</p>
                    </div>
                  </div>

                  {listing.price && (
                    <div className="info-row">
                      <DollarSign size={20} />
                      <div>
                        <strong>Price Range</strong>
                        <p>{listing.price}</p>
                      </div>
                    </div>
                  )}

                  {listing.hours && (
                    <div className="info-row">
                      <Clock size={20} />
                      <div>
                        <strong>Operating Hours</strong>
                        <p>{listing.hours}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {amenitiesList.length > 0 && (
                <div className="detail-section">
                  <h2>Amenities</h2>
                  <div className="amenities-grid">
                    {amenitiesList.map((amenity, index) => (
                      <div key={index} className="amenity-tag">
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="detail-sidebar">
              <div className="sidebar-card card">
                <h3>Plan Your Visit</h3>
                <p>Add this destination to your trip planner to organize your perfect itinerary.</p>
                <button 
                  className="btn btn-primary btn-block"
                  onClick={() => navigate('/tourist/planner')}
                >
                  Add to Trip Planner
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetails;