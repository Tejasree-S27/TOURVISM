import React, { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Calendar, MapPin, DollarSign } from 'lucide-react';
import './TripPlanner.css';

const TripPlanner = () => {
  const [tripName, setTripName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [notes, setNotes] = useState('');
  const [destinations, setDestinations] = useState([
    { name: '', duration: '', budget: '', activities: '' }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const addDestination = () => {
    setDestinations([...destinations, { name: '', duration: '', budget: '', activities: '' }]);
  };

  const removeDestination = (index) => {
    if (destinations.length > 1) {
      setDestinations(destinations.filter((_, i) => i !== index));
    }
  };

  const updateDestination = (index, field, value) => {
    const updated = destinations.map((dest, i) => 
      i === index ? { ...dest, [field]: value } : dest
    );
    setDestinations(updated);
  };

  const calculateTotalBudget = () => {
    return destinations.reduce((sum, dest) => sum + (parseFloat(dest.budget) || 0), 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!tripName || !startDate || !endDate) {
      setError('Please fill in all required fields');
      return;
    }

    if (new Date(startDate) > new Date(endDate)) {
      setError('End date must be after start date');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await addDoc(collection(db, 'trips'), {
        name: tripName,
        startDate,
        endDate,
        notes,
        destinations: destinations.filter(d => d.name),
        userId: currentUser.uid,
        createdAt: new Date().toISOString()
      });

      navigate('/tourist/dashboard');
    } catch (err) {
      setError('Failed to create trip. Please try again.');
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="trip-planner">
      <div className="container">
        <div className="planner-header">
          <h1>Plan Your Trip</h1>
          <p>Create a detailed itinerary with budget planning</p>
        </div>

        <form onSubmit={handleSubmit} className="planner-form">
          {error && <div className="error">{error}</div>}

          <div className="form-section card">
            <h2>Trip Details</h2>
            
            <div className="input-group">
              <label>Trip Name *</label>
              <input
                type="text"
                value={tripName}
                onChange={(e) => setTripName(e.target.value)}
                placeholder="e.g., Summer Europe Adventure"
                required
              />
            </div>

            <div className="form-row">
              <div className="input-group">
                <label>Start Date *</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <label>End Date *</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Trip Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any notes or special considerations for your trip..."
                rows="4"
              />
            </div>
          </div>

          <div className="form-section card">
            <div className="section-header">
              <h2>Destinations & Budget</h2>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={addDestination}
              >
                <Plus size={18} />
                Add Destination
              </button>
            </div>

            {destinations.map((dest, index) => (
              <div key={index} className="destination-form">
                <div className="destination-header">
                  <h3>Destination {index + 1}</h3>
                  {destinations.length > 1 && (
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeDestination(index)}
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>

                <div className="form-row">
                  <div className="input-group">
                    <label>Destination Name</label>
                    <div className="input-with-icon">
                      <MapPin size={18} />
                      <input
                        type="text"
                        value={dest.name}
                        onChange={(e) => updateDestination(index, 'name', e.target.value)}
                        placeholder="e.g., Paris, France"
                      />
                    </div>
                  </div>

                  <div className="input-group">
                    <label>Duration (days)</label>
                    <div className="input-with-icon">
                      <Calendar size={18} />
                      <input
                        type="number"
                        value={dest.duration}
                        onChange={(e) => updateDestination(index, 'duration', e.target.value)}
                        placeholder="3"
                        min="1"
                      />
                    </div>
                  </div>

                  <div className="input-group">
                    <label>Budget ($)</label>
                    <div className="input-with-icon">
                      <DollarSign size={18} />
                      <input
                        type="number"
                        value={dest.budget}
                        onChange={(e) => updateDestination(index, 'budget', e.target.value)}
                        placeholder="500"
                        min="0"
                        step="0.01"
                      />
                    </div>
                  </div>
                </div>

                <div className="input-group">
                  <label>Activities</label>
                  <textarea
                    value={dest.activities}
                    onChange={(e) => updateDestination(index, 'activities', e.target.value)}
                    placeholder="List activities you plan to do here..."
                    rows="2"
                  />
                </div>
              </div>
            ))}

            <div className="budget-summary">
              <h3>Total Trip Budget</h3>
              <div className="budget-amount">${calculateTotalBudget().toFixed(2)}</div>
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className="btn btn-primary btn-lg"
              disabled={loading}
            >
              {loading ? 'Creating Trip...' : 'Create Trip'}
            </button>
            <button 
              type="button" 
              className="btn btn-outline btn-lg"
              onClick={() => navigate('/tourist/dashboard')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TripPlanner;