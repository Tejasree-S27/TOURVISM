import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, DollarSign, Trash2, Plus, Clock } from 'lucide-react';
import { format } from 'date-fns';
import './TouristDashboard.css';

const TouristDashboard = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    fetchTrips();
  }, [currentUser]);

  const fetchTrips = async () => {
    try {
      const q = query(
        collection(db, 'trips'),
        where('userId', '==', currentUser.uid)
      );
      const querySnapshot = await getDocs(q);
      const tripsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTrips(tripsData);
    } catch (error) {
      console.error('Error fetching trips:', error);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      try {
        await deleteDoc(doc(db, 'trips', id));
        fetchTrips();
      } catch (error) {
        console.error('Error deleting trip:', error);
      }
    }
  };

  const calculateTotalBudget = (trip) => {
    return trip.destinations?.reduce((sum, dest) => sum + (parseFloat(dest.budget) || 0), 0) || 0;
  };

  if (loading) {
    return <div className="loading">Loading your trips...</div>;
  }

  return (
    <div className="tourist-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1>My Trips</h1>
            <p>Plan and manage your travel adventures</p>
          </div>
          <Link to="/tourist/planner" className="btn btn-primary">
            <Plus size={20} />
            Plan New Trip
          </Link>
        </div>

        {trips.length === 0 ? (
          <div className="empty-state card">
            <Calendar size={64} />
            <h3>No trips yet</h3>
            <p>Start planning your first adventure!</p>
            <Link to="/tourist/planner" className="btn btn-primary">
              Create Your First Trip
            </Link>
          </div>
        ) : (
          <div className="trips-grid">
            {trips.map((trip) => (
              <div key={trip.id} className="trip-card card">
                <div className="trip-header">
                  <h3>{trip.name}</h3>
                  <button 
                    className="delete-icon-btn"
                    onClick={() => handleDelete(trip.id)}
                    title="Delete trip"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="trip-info">
                  <div className="trip-info-item">
                    <Calendar size={18} />
                    <span>
                      {format(new Date(trip.startDate), 'MMM dd, yyyy')} - {format(new Date(trip.endDate), 'MMM dd, yyyy')}
                    </span>
                  </div>
                  
                  {trip.destinations && trip.destinations.length > 0 && (
                    <div className="trip-info-item">
                      <MapPin size={18} />
                      <span>{trip.destinations.length} destination{trip.destinations.length > 1 ? 's' : ''}</span>
                    </div>
                  )}

                  <div className="trip-info-item">
                    <DollarSign size={18} />
                    <span>Budget: ${calculateTotalBudget(trip).toFixed(2)}</span>
                  </div>
                </div>

                {trip.destinations && trip.destinations.length > 0 && (
                  <div className="trip-destinations">
                    <h4>Destinations</h4>
                    <div className="destinations-list">
                      {trip.destinations.map((dest, index) => (
                        <div key={index} className="destination-item">
                          <div className="destination-info">
                            <strong>{dest.name}</strong>
                            <span className="destination-date">
                              <Clock size={14} />
                              {dest.duration} day{dest.duration > 1 ? 's' : ''}
                            </span>
                          </div>
                          {dest.budget && (
                            <span className="destination-budget">${dest.budget}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {trip.notes && (
                  <div className="trip-notes">
                    <h4>Notes</h4>
                    <p>{trip.notes}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TouristDashboard;