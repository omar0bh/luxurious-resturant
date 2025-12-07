import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Luxe Restaurant</h3>
            <p>Experience fine dining at its best</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/menu">Menu</a></li>
              <li><a href="/reservations">Reservations</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact</h4>
            <p>📍 123 Gourmet Street</p>
            <p>📞 (555) 123-4567</p>
            <p>✉️ info@luxerestaurant.com</p>
          </div>
          
          <div className="footer-section">
            <h4>Hours</h4>
            <p>Mon-Thu: 11am - 10pm</p>
            <p>Fri-Sat: 11am - 11pm</p>
            <p>Sunday: 10am - 9pm</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Luxe Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
