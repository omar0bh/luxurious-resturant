import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Message sent! We will respond shortly.');
    setTimeout(() => setStatus(''), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you</p>
      </div>

      <div className="container">
        <div className="contact-content">
          <form onSubmit={handleSubmit} className="contact-form card">
            {status && <div className="success">{status}</div>}
            
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
            
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              rows="6"
              required
            />
            
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>

          <div className="contact-info">
            <div className="info-box card">
              <h3>📍 Address</h3>
              <p>123 Gourmet Street<br />Downtown District<br />City, State 12345</p>
            </div>

            <div className="info-box card">
              <h3>📞 Phone</h3>
              <p>(555) 123-4567</p>
            </div>

            <div className="info-box card">
              <h3>✉️ Email</h3>
              <p>info@luxerestaurant.com</p>
            </div>

            <div className="info-box card">
              <h3>⏰ Hours</h3>
              <p>Mon-Thu: 11am - 10pm<br />
                 Fri-Sat: 11am - 11pm<br />
                 Sunday: 10am - 9pm</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
