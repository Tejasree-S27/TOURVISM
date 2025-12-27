import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import TouristDashboard from './pages/TouristDashboard';
import BusinessDashboard from './pages/BusinessDashboard';
import Destinations from './pages/Destinations';
import DestinationDetails from './pages/DestinationDetails';
import TripPlanner from './pages/TripPlanner';
import ContactUs from './pages/ContactUs';
import './App.css';

const PrivateRoute = ({ children, allowedRole }) => {
  const { currentUser, userProfile } = useAuth();
  
  if (!currentUser) {
    return <Navigate to="/login" />;
  }
  
  if (allowedRole && userProfile?.role !== allowedRole) {
    return <Navigate to="/" />;
  }
  
  return children;
};

function AppRoutes() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/destination/:id" element={<DestinationDetails />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route 
          path="/tourist/dashboard" 
          element={
            <PrivateRoute allowedRole="tourist">
              <TouristDashboard />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/tourist/planner" 
          element={
            <PrivateRoute allowedRole="tourist">
              <TripPlanner />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/business/dashboard" 
          element={
            <PrivateRoute allowedRole="business">
              <BusinessDashboard />
            </PrivateRoute>
          } 
        />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;