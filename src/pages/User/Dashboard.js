import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';
import './Dashboard.css';

const UserDashboard = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  const mockBookings = [
    { id: 1, date: '2024-12-15', time: '19:00', guests: 4, status: 'confirmed' },
    { id: 2, date: '2024-12-20', time: '20:00', guests: 2, status: 'pending' }
  ];

  const mockOrders = [
    { id: 1, date: '2024-12-05', total: 85, status: 'delivered' },
    { id: 2, date: '2024-12-10', total: 62, status: 'in-progress' }
  ];

  return (
    <div className="user-dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {user.name}!</h1>
        <p>Manage your bookings, orders, and preferences</p>
      </div>

      <div className="container">
        <div className="dashboard-grid">
          <section className="dashboard-section card">
            <h2>Profile Information</h2>
            <div className="profile-info">
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Loyalty Points:</strong> 250</p>
              <button className="btn btn-secondary">Edit Profile</button>
            </div>
          </section>

          <section className="dashboard-section card">
            <h2>My Bookings</h2>
            {mockBookings.map(booking => (
              <div key={booking.id} className="booking-item">
                <div>
                  <p><strong>{booking.date}</strong> at {booking.time}</p>
                  <p>{booking.guests} guests - {booking.status}</p>
                </div>
                <button className="btn btn-secondary">Modify</button>
              </div>
            ))}
          </section>

          <section className="dashboard-section card">
            <h2>Order History</h2>
            {mockOrders.map(order => (
              <div key={order.id} className="order-item">
                <div>
                  <p><strong>Order #{order.id}</strong></p>
                  <p>{order.date} - ${order.total}</p>
                  <p className="status">{order.status}</p>
                </div>
                <button className="btn btn-secondary">View</button>
              </div>
            ))}
          </section>

          <section className="dashboard-section card">
            <h2>Favorite Dishes</h2>
            <p>Grilled Salmon</p>
            <p>Caesar Salad</p>
            <p>Chocolate Lava Cake</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
