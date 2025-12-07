import React, { useState } from 'react';

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    restaurantName: 'Luxe Restaurant',
    email: 'info@luxerestaurant.com',
    phone: '(555) 123-4567',
    address: '123 Gourmet Street',
    openTime: '11:00',
    closeTime: '22:00',
    maxBookingDays: 30,
    minBookingHours: 2,
    deliveryFee: 5,
    deliveryRadius: 10
  });

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <div className="admin-settings">
      <div className="admin-header">
        <h1>Restaurant Settings</h1>
        <p>Configure restaurant information and policies</p>
      </div>

      <div className="settings-grid">
        <div className="settings-card">
          <h3>🏪 Restaurant Information</h3>
          <div className="form-group">
            <label>Restaurant Name</label>
            <input
              type="text"
              value={settings.restaurantName}
              onChange={(e) => setSettings({...settings, restaurantName: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({...settings, email: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              value={settings.phone}
              onChange={(e) => setSettings({...settings, phone: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              value={settings.address}
              onChange={(e) => setSettings({...settings, address: e.target.value})}
            />
          </div>
        </div>

        <div className="settings-card">
          <h3>⏰ Operating Hours</h3>
          <div className="form-group">
            <label>Opening Time</label>
            <input
              type="time"
              value={settings.openTime}
              onChange={(e) => setSettings({...settings, openTime: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Closing Time</label>
            <input
              type="time"
              value={settings.closeTime}
              onChange={(e) => setSettings({...settings, closeTime: e.target.value})}
            />
          </div>
        </div>

        <div className="settings-card">
          <h3>📅 Booking Policies</h3>
          <div className="form-group">
            <label>Max Booking Days in Advance</label>
            <input
              type="number"
              value={settings.maxBookingDays}
              onChange={(e) => setSettings({...settings, maxBookingDays: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Minimum Hours Before Booking</label>
            <input
              type="number"
              value={settings.minBookingHours}
              onChange={(e) => setSettings({...settings, minBookingHours: e.target.value})}
            />
          </div>
        </div>

        <div className="settings-card">
          <h3>🚚 Delivery Settings</h3>
          <div className="form-group">
            <label>Delivery Fee ($)</label>
            <input
              type="number"
              value={settings.deliveryFee}
              onChange={(e) => setSettings({...settings, deliveryFee: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Delivery Radius (miles)</label>
            <input
              type="number"
              value={settings.deliveryRadius}
              onChange={(e) => setSettings({...settings, deliveryRadius: e.target.value})}
            />
          </div>
        </div>
      </div>

      <div className="settings-actions">
        <button className="btn btn-primary" onClick={handleSave}>
          💾 Save Settings
        </button>
        <button className="btn btn-secondary">
          🔄 Reset to Default
        </button>
      </div>
    </div>
  );
};

export default AdminSettings;
