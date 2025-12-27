import React, { useState, useEffect } from 'react';
import { collection, addDoc, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Plus, MapPin, DollarSign, Clock, Trash2, Image as ImageIcon, Mail, Eye, EyeOff } from 'lucide-react';
import './BusinessDashboard.css';

const BusinessDashboard = () => {
  const [listings, setListings] = useState([]);
  const [messages, setMessages] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState('listings');
  const [loading, setLoading] = useState(true);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const { currentUser } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    type: 'attraction',
    description: '',
    location: '',
    price: '',
    hours: '',
    category: '',
    amenities: '',
    coordinates: ''
  });

  useEffect(() => {
    fetchListings();
    fetchMessages();
  }, [currentUser]);

  const fetchListings = async () => {
    try {
      const q = query(
        collection(db, 'listings'),
        where('ownerId', '==', currentUser.uid)
      );
      const querySnapshot = await getDocs(q);
      const listingsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setListings(listingsData);
    } catch (error) {
      console.error('Error fetching listings:', error);
    }
    setLoading(false);
  };

  const fetchMessages = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'contacts'));
      const messagesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })).sort((a, b) => b.timestamp?.toDate() - a.timestamp?.toDate());
      setMessages(messagesData);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = '';
      
      if (imageFile) {
        const imageRef = ref(storage, `listings/${Date.now()}_${imageFile.name}`);
        await uploadBytes(imageRef, imageFile);
        imageUrl = await getDownloadURL(imageRef);
      }

      await addDoc(collection(db, 'listings'), {
        ...formData,
        imageUrl,
        ownerId: currentUser.uid,
        createdAt: new Date().toISOString(),
        rating: 0,
        reviews: []
      });

      setImageFile(null);
      setImagePreview('');
      setShowForm(false);
      fetchListings();
    } catch (error) {
      console.error('Error adding listing:', error);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await deleteDoc(doc(db, 'listings', id));
        fetchListings();
      } catch (error) {
        console.error('Error deleting listing:', error);
      }
    }
  };

  const handleDeleteMessage = async (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await deleteDoc(doc(db, 'contacts', id));
        fetchMessages();
      } catch (error) {
        console.error('Error deleting message:', error);
      }
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      fetchMessages();
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  };

  if (loading && listings.length === 0) {
    return <div className="loading">Loading your listings...</div>;
  }

  return (
    <div className="business-dashboard">
      <div className="container">
        <div className="dashboard-tabs">
          <button
            className={`tab-btn ${activeTab === 'listings' ? 'active' : ''}`}
            onClick={() => setActiveTab('listings')}
          >
            My Listings
          </button>
          <button
            className={`tab-btn ${activeTab === 'messages' ? 'active' : ''}`}
            onClick={() => setActiveTab('messages')}
          >
            <Mail size={18} />
            Messages ({messages.length})
          </button>
        </div>

        {activeTab === 'listings' && (
          <>
            <div className="dashboard-header">
              <div>
                <h1>My Listings</h1>
                <p>Manage your attractions and restaurants</p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => setShowForm(!showForm)}
              >
                <Plus size={20} />
                Add New Listing
              </button>
            </div>

            {showForm && (
              <div className="listing-form card fade-in">
                <h3>Create New Listing</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="input-group">
                      <label>Business Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        placeholder="Enter business name"
                      />
                    </div>

                    <div className="input-group">
                      <label>Type</label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      >
                        <option value="attraction">Attraction</option>
                        <option value="restaurant">Restaurant</option>
                        <option value="hotel">Hotel</option>
                      </select>
                    </div>
                  </div>

                  <div className="input-group">
                    <label>Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                      placeholder="Describe your business"
                    />
                  </div>

                  <div className="form-row">
                    <div className="input-group">
                      <label>Location</label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        required
                        placeholder="doorNo,Street, City, Country,coordinateseexample:(40.7128,-7240070}"
                      />
                    </div>

                    <div className="input-group">
                      <label>Category</label>
                      <input
                        type="text"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        placeholder="e.g., Museum, Italian Cuisine"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="input-group">
                      <label>Price Range</label>
                      <input
                        type="text"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        placeholder="e.g., $$ or $10-30"
                      />
                    </div>

                    <div className="input-group">
                      <label>Operating Hours</label>
                      <input
                        type="text"
                        value={formData.hours}
                        onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
                        placeholder="e.g., 9AM - 5PM"
                      />
                    </div>
                  </div>

                  <div className="input-group">
                    <label>Amenities (comma separated)</label>
                    <input
                      type="text"
                      value={formData.amenities}
                      onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
                      placeholder="e.g., WiFi, Parking, Wheelchair Accessible"
                    />
                  </div>

                  <div className="form-row">
                    <div className="input-group">
                      <label>Latitude</label>
                      <input
                        type="number"
                        step="any"
                        value={formData.lat}
                        onChange={(e) => setFormData({ ...formData, lat: e.target.value })}
                        placeholder="e.g., 40.7128"
                      />
                    </div>

                    <div className="input-group">
                      <label>Longitude</label>
                      <input
                        type="number"
                        step="any"
                        value={formData.lng}
                        onChange={(e) => setFormData({ ...formData, lng: e.target.value })}
                        placeholder="e.g., -74.0060"
                      />
                    </div>
                  </div>

                  <div className="input-group">
                    <div className="image-upload">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        id="image-input"
                        style={{ display: 'none' }}
                      />
                      <label htmlFor="image-input" className="image-upload-btn">
                        <ImageIcon size={20} />
                        Choose Image
                      </label>
                      {imagePreview && (
                        <img src={imagePreview} alt="Preview" className="image-preview" />
                      )}
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                      {loading ? 'Creating...' : 'Create Listing'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setShowForm(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="listings-grid">
              {listings.length === 0 ? (
                <div className="empty-state">
                  <p>No listings yet. Create your first listing to get started!</p>
                </div>
              ) : (
                listings.map((listing) => (
                  <div key={listing.id} className="listing-card card">
                    {listing.imageUrl && (
                      <img src={listing.imageUrl} alt={listing.name} className="listing-image" />
                    )}
                    <div className="listing-content">
                      <div className="listing-header">
                        <h3>{listing.name}</h3>
                        <span className="listing-type">{listing.type}</span>
                      </div>
                      <p className="listing-description">{listing.description}</p>

                      <div className="listing-details">
                        <div className="detail-item">
                          <MapPin size={16} />
                          <span>{listing.location}</span>
                        </div>
                        {listing.price && (
                          <div className="detail-item">
                            <DollarSign size={16} />
                            <span>{listing.price}</span>
                          </div>
                        )}
                        {listing.hours && (
                          <div className="detail-item">
                            <Clock size={16} />
                            <span>{listing.hours}</span>
                          </div>
                        )}
                      </div>

                      <button
                        className="btn btn-outline btn-delete"
                        onClick={() => handleDelete(listing.id)}
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {activeTab === 'messages' && (
          <div className="messages-section">
            <div className="dashboard-header">
              <div>
                <h1>Contact Messages</h1>
                <p>View and manage messages from users</p>
              </div>
            </div>

            <div className="messages-grid">
              {messages.length === 0 ? (
                <div className="empty-state">
                  <p>No messages yet.</p>
                </div>
              ) : (
                messages.map((message) => (
                  <div key={message.id} className={`message-card card ${message.status === 'unread' ? 'unread' : ''}`}>
                    <div className="message-header">
                      <div className="message-sender">
                        <h4>{message.name}</h4>
                        <span className="message-email">{message.email}</span>
                      </div>
                      <div className="message-actions">
                        <button
                          className="btn btn-outline btn-small"
                          onClick={() => handleMarkAsRead(message.id)}
                          title="Mark as read"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          className="btn btn-outline btn-delete btn-small"
                          onClick={() => handleDeleteMessage(message.id)}
                          title="Delete message"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="message-content">
                      <p>{message.message}</p>
                    </div>
                    <div className="message-footer">
                      <span className="message-date">
                        {message.timestamp?.toDate().toLocaleDateString()} at {message.timestamp?.toDate().toLocaleTimeString()}
                      </span>
                      {message.status === 'unread' && (
                        <span className="unread-badge">Unread</span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BusinessDashboard;