import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Menu, X, MapPin, LogOut, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser, userProfile, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand">
          <MapPin size={28} />
          <span>Tourvism</span>
        </Link>

        <button 
          className="navbar-toggle"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <Link to="/destinations" className="navbar-link">
            Destinations
          </Link>
          <Link to="/contact-us" className="navbar-link">
            Contact Us
          </Link>
          
          {currentUser ? (
            <>
              {userProfile?.role === 'tourist' && (
                <>
                  <Link to="/tourist/dashboard" className="navbar-link">
                    My Trips
                  </Link>
                  <Link to="/tourist/planner" className="navbar-link">
                    Plan Trip
                  </Link>
                </>
              )}
              
              {userProfile?.role === 'business' && (
                <Link to="/business/dashboard" className="navbar-link">
                  Dashboard
                </Link>
              )}
              
              <div className="navbar-user">
                <User size={18} />
                <span>{userProfile?.name || 'User'}</span>
              </div>
              
              <button onClick={handleLogout} className="btn btn-outline navbar-btn">
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline navbar-btn">
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary navbar-btn">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;