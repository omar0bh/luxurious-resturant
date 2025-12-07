import React, { useState } from 'react';
import './Reservations.css';

const Reservations = () => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 2,
    name: '',
    email: '',
    phone: '',
    specialRequests: ''
  });
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission - replace with API call
    setMessage('Reservation request submitted! We will confirm shortly.');
    setTimeout(() => setMessage(''), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="reservations-page">
      <div className="reservations-header">
        <h1>Make a Reservation</h1>
        <p>Book your table for an unforgettable dining experience</p>
      </div>

      <div className="container">
        <div className="reservation-content">
          <form onSubmit={handleSubmit} className="reservation-form card">
            {message && <div className="success">{message}</div>}
            
            <div className="form-row">
              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              
              <div className="form-group">
                <label>Time *</label>
                <select name="time" value={formData.time} onChange={handleChange} required>
                  <option value="">Select time</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="13:00">1:00 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="21:00">9:00 PM</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Number of Guests *</label>
              <input
                type="number"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                min="1"
                max="20"
                required
              />
            </div>

            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Special Requests</label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows="4"
                placeholder="Dietary restrictions, allergies, special occasions..."
              />
            </div>

            <button type="submit" className="btn btn-primary">Book Table</button>
          </form>

          <div className="reservation-info">
            <div className="info-card card">
              <h3>📍 Location</h3>
              <p>123 Gourmet Street<br />Downtown District</p>
            </div>

            <div className="info-card card">
              <h3>⏰ Hours</h3>
              <p>Mon-Thu: 11am - 10pm<br />
                 Fri-Sat: 11am - 11pm<br />
                 Sunday: 10am - 9pm</p>
            </div>

            <div className="info-card card">
              <h3>📞 Contact</h3>
              <p>(555) 123-4567<br />
                 info@luxerestaurant.com</p>
            </div>

            <div className="info-card card">
              <h3>ℹ️ Policies</h3>
              <p>• Reservations can be cancelled up to 24 hours in advance<br />
                 • Late arrivals may result in reduced dining time<br />
                 • Large parties (8+) require deposit</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservations;
