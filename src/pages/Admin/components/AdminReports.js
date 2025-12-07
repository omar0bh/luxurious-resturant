import React from 'react';

const AdminReports = () => {
  const salesData = {
    today: 4850,
    week: 28500,
    month: 125000,
    year: 1450000
  };

  const topDishes = [
    { name: 'Grilled Salmon', orders: 145, revenue: 4640 },
    { name: 'Ribeye Steak', orders: 98, revenue: 4410 },
    { name: 'Caesar Salad', orders: 210, revenue: 2520 }
  ];

  return (
    <div className="admin-reports">
      <div className="admin-header">
        <h1>Reports & Analytics</h1>
        <p>View detailed business insights</p>
      </div>

      <div className="reports-grid">
        <div className="report-card">
          <h3>📊 Sales Overview</h3>
          <div className="sales-stats">
            <div className="sales-item">
              <span>Today</span>
              <strong>${salesData.today}</strong>
            </div>
            <div className="sales-item">
              <span>This Week</span>
              <strong>${salesData.week}</strong>
            </div>
            <div className="sales-item">
              <span>This Month</span>
              <strong>${salesData.month}</strong>
            </div>
            <div className="sales-item">
              <span>This Year</span>
              <strong>${salesData.year}</strong>
            </div>
          </div>
        </div>

        <div className="report-card">
          <h3>🏆 Top Selling Dishes</h3>
          <div className="top-dishes">
            {topDishes.map((dish, idx) => (
              <div key={idx} className="dish-stat">
                <div>
                  <strong>{dish.name}</strong>
                  <p>{dish.orders} orders</p>
                </div>
                <span className="revenue">${dish.revenue}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="report-card">
          <h3>📈 Performance Metrics</h3>
          <div className="metrics">
            <div className="metric-item">
              <span>Average Order Value</span>
              <strong>$68</strong>
            </div>
            <div className="metric-item">
              <span>Customer Satisfaction</span>
              <strong>4.8/5.0</strong>
            </div>
            <div className="metric-item">
              <span>Table Turnover Rate</span>
              <strong>2.3x/day</strong>
            </div>
          </div>
        </div>

        <div className="report-card">
          <h3>📅 Booking Trends</h3>
          <p>Peak hours: 7:00 PM - 9:00 PM</p>
          <p>Busiest day: Saturday</p>
          <p>Average party size: 3.2 people</p>
        </div>
      </div>

      <div className="export-section">
        <button className="btn btn-primary">📥 Export to Excel</button>
        <button className="btn btn-secondary">📄 Generate PDF Report</button>
      </div>
    </div>
  );
};

export default AdminReports;
