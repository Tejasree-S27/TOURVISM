import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, DollarSign, Building2 } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content fade-in">
            <h1 className="hero-title">
              Plan Your Perfect Journey
            </h1>
            <p className="hero-subtitle">
              Discover amazing destinations, manage your budget, and create unforgettable memories with Tourvism
            </p>
            <div className="hero-buttons">
              <Link to="/destinations" className="btn btn-primary btn-lg">
                Explore Destinations
              </Link>
              <Link to="/signup" className="btn btn-secondary btn-lg">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Tourvism?</h2>
          
          <div className="grid grid-3">
            <div className="feature-card card">
              <div className="feature-icon">
                <img src="https://www.tripsavvy.com/thmb/owrRikevDjHR8dkC0frH711-IEk=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/miamibeachatnight-5b0df8248023b90036f96119.jpg" alt="Destinations" className="feature-image" />
              </div>
              <h3>Discover Destinations</h3>
              <p>Browse through curated destinations with detailed information about attractions, restaurants, and local experiences.</p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <img src="https://tse4.mm.bing.net/th/id/OIP.iMNJYzuKCmO9paEP2hBP8gHaFj?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Budget Planning" className="feature-image" />
              </div>
              <h3>Budget Planning</h3>
              <p>Plan your trip according to your budget with cost estimates and smart recommendations for every expense.</p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <img src="https://tse3.mm.bing.net/th/id/OIP.-xYYIVa1RbiK-1e_oAecaQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Itinerary Builder" className="feature-image" />
              </div>
              <h3>Itinerary Builder</h3>
              <p>Create personalized day-by-day itineraries and manage your travel schedule effortlessly.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="business-section">
        <div className="container">
          <div className="business-content">
            <div className="business-text">
              <Building2 size={48} />
              <h2>Are you a business owner?</h2>
              <p>Register your attraction or restaurant on Tourvism and reach thousands of travelers planning their perfect trip.</p>
              <Link to="/signup" className="btn btn-primary">
                Register Your Business
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Start Planning Your Adventure Today</h2>
            <p>Join thousands of travelers who trust Tourvism for their journey</p>
            <Link to="/signup" className="btn btn-primary btn-lg">
              Create Free Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;