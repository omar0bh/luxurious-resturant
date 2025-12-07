import React, { useState } from 'react';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([
    {
      id: 'BK-001',
      customer: { name: 'Emily Davis', phone: '(555) 111-2222', email: 'emily@email.com' },
      date: '2024-12-08',
      time: '19:00',
      guests: 4,
      table: 'Table 5',
      status: 'confirmed',
      specialRequests: 'Window seat preferred, celebrating anniversary'
    },
    {
      id: 'BK-002',
      customer: { name: 'Robert Wilson', phone: '(555) 222-3333', email: 'robert@email.com' },
      date: '2024-12-08',
      time: '20:00',
      guests: 2,
      table: 'Table 12',
      status: 'pending',
      specialRequests: ''
    },
    {
      id: 'BK-003',
      customer: { name: 'Lisa Anderson', phone: '(555) 333-4444', email: 'lisa@email.com' },
      date: '2024-12-09',
      time: '18:30',
      guests: 6,
      table: 'Table 8',
      status: 'confirmed',
      specialRequests: 'High chair needed for toddler'
    }
  ]);

  const updateBookingStatus = (bookingId, newStatus) => {
    setBookings(bookings.map(booking => 
      booking.id === bookingId ? { ...booking, status: newStatus } : booking
    ));
  };

  return (
    <div className="admin-bookings">
      <div className="admin-header">
        <h1>Reservation Management</h1>
        <p>Manage table bookings and reservations</p>
      </div>

      <div className="bookings-grid">
        {bookings.map(booking => (
          <div key={booking.id} className="booking-card">
            <div className="booking-header">
              <div>
                <h3>{booking.id}</h3>
                <p className="booking-date">📅 {booking.date} at {booking.time}</p>
              </div>
              <span className={`status-badge ${booking.status}`}>
                {booking.status}
              </span>
            </div>

            <div className="booking-details">
              <div className="detail-row">
                <span className="detail-label">👤 Customer:</span>
                <span className="detail-value">{booking.customer.name}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">📞 Phone:</span>
                <span className="detail-value">{booking.customer.phone}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">✉️ Email:</span>
                <span className="detail-value">{booking.customer.email}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">👥 Guests:</span>
                <span className="detail-value">{booking.guests} people</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">🪑 Table:</span>
                <span className="detail-value">{booking.table}</span>
              </div>
            </div>

            {booking.specialRequests && (
              <div className="booking-notes">
                <h4>📝 Special Requests</h4>
                <p>{booking.specialRequests}</p>
              </div>
            )}

            <div className="booking-actions">
              {booking.status === 'pending' && (
                <>
                  <button 
                    className="btn btn-primary"
                    onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                  >
                    Confirm
                  </button>
                  <button 
                    className="btn btn-danger"
                    onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                  >
                    Decline
                  </button>
                </>
              )}
              {booking.status === 'confirmed' && (
                <>
                  <button 
                    className="btn btn-primary"
                    onClick={() => updateBookingStatus(booking.id, 'seated')}
                  >
                    Mark as Seated
                  </button>
                  <button className="btn btn-secondary">Send Reminder</button>
                </>
              )}
              <button className="btn btn-secondary">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminBookings;
