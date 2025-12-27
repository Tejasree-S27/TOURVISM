import React, { useState } from 'react';
import { db } from '../config/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Mail, Send, CheckCircle, AlertCircle } from 'lucide-react';
import './ContactUs.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); 

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await addDoc(collection(db, 'contacts'), {
        ...formData,
        timestamp: serverTimestamp(),
        status: 'unread'
      });

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-us">
      <div className="container">
        <div className="contact-header">
          <Mail size={48} className="contact-icon" />
          <h1>Contact Us</h1>
          <p>We would love to hear from you... Send us a message and we'll respond as soon as possible.</p>
        </div>

        <div className="contact-content">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                placeholder="Tell us how we can help you..."
                rows="6"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>Sending...</>
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </button>

            {submitStatus === 'success' && (
              <div className="status-message success">
                <CheckCircle size={20} />
                Thank you! Your message has been sent successfully... We'll get back to you soon.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="status-message error">
                <AlertCircle size={20} />
                Sorry, there was an error sending your message. Please try again...
              </div>
            )}
          </form>

          <div className="contact-info">
            <h3>Get in Touch</h3>
            <div className="info-item">
              <strong>Email:</strong> support@tourvism.com
            </div>
            <div className="info-item">
              <strong>Phone:</strong> +91 (962) 623-4556
            </div>
            <div className="info-item">
              <strong>Address:</strong> 9-131-A Travel Street, Adventure City, AC 12345 , palamaneru
            </div>
            <div className="info-item">
              <strong>Hours:</strong> Monday - Friday, 9 AM - 6 PM EST
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
