import React from 'react';

const AdminOverview = () => {
  const stats = {
    todayRevenue: 4850,
    todayOrders: 23,
    todayBookings: 18,
    occupancyRate: 87,
    pendingOrders: 5,
    activeBookings: 12
  };

  const recentOrders = [
    { id: 'ORD-1234', customer: 'John Smith', total: 85, status: 'preparing', time: '10 mins ago' },
    { id: 'ORD-1235', customer: 'Sarah Johnson', total: 125, status: 'ready', time: '15 mins ago' },
    { id: 'ORD-1236', customer: 'Mike Brown', total: 65, status: 'pending', time: '5 mins ago' }
  ];

  return (
    <div className="admin-overview">
      <div className="admin-header">
        <h1>Dashboard Overview</h1>
        <p>Real-time restaurant management</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card revenue">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>Today's Revenue</h3>
            <p className="stat-value">${stats.todayRevenue}</p>
            <span className="stat-change positive">+12% from yesterday</span>
          </div>
        </div>

        <div className="stat-card orders">
          <div className="stat-icon">🛒</div>
          <div className="stat-info">
            <h3>Orders Today</h3>
            <p className="stat-value">{stats.todayOrders}</p>
            <span className="stat-badge">{stats.pendingOrders} pending</span>
          </div>
        </div>

        <div className="stat-card bookings">
          <div className="stat-icon">📅</div>
          <div className="stat-info">
            <h3>Reservations</h3>
            <p className="stat-value">{stats.todayBookings}</p>
            <span className="stat-badge">{stats.activeBookings} active</span>
          </div>
        </div>

        <div className="stat-card occupancy">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <h3>Occupancy Rate</h3>
            <p className="stat-value">{stats.occupancyRate}%</p>
            <span className="stat-change positive">+5% from last week</span>
          </div>
        </div>
      </div>

      <div className="recent-activity">
        <div className="activity-header">
          <h2>Recent Orders</h2>
          <button className="btn btn-secondary">View All</button>
        </div>
        
        <div className="orders-list">
          {recentOrders.map(order => (
            <div key={order.id} className="order-item">
              <div className="order-info">
                <h4>{order.id}</h4>
                <p>{order.customer}</p>
                <span className="order-time">{order.time}</span>
              </div>
              <div className="order-details">
                <p className="order-total">${order.total}</p>
                <span className={`status-badge ${order.status}`}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
