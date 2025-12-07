import React from 'react';

const AdminCustomers = () => {
  const customers = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john@email.com',
      phone: '(555) 123-4567',
      totalOrders: 15,
      totalSpent: 1250,
      lastOrder: '2024-12-05',
      status: 'active'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah@email.com',
      phone: '(555) 234-5678',
      totalOrders: 8,
      totalSpent: 680,
      lastOrder: '2024-12-06',
      status: 'active'
    },
    {
      id: 3,
      name: 'Mike Brown',
      email: 'mike@email.com',
      phone: '(555) 345-6789',
      totalOrders: 22,
      totalSpent: 2100,
      lastOrder: '2024-12-07',
      status: 'vip'
    }
  ];

  return (
    <div className="admin-customers">
      <div className="admin-header">
        <h1>Customer Database</h1>
        <p>View and manage customer information</p>
      </div>

      <div className="customers-stats">
        <div className="stat-box">
          <h3>{customers.length}</h3>
          <p>Total Customers</p>
        </div>
        <div className="stat-box">
          <h3>{customers.filter(c => c.status === 'vip').length}</h3>
          <p>VIP Customers</p>
        </div>
        <div className="stat-box">
          <h3>${customers.reduce((sum, c) => sum + c.totalSpent, 0)}</h3>
          <p>Total Revenue</p>
        </div>
      </div>

      <div className="customers-table">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Contact</th>
              <th>Orders</th>
              <th>Total Spent</th>
              <th>Last Order</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => (
              <tr key={customer.id}>
                <td><strong>{customer.name}</strong></td>
                <td>
                  <div>{customer.email}</div>
                  <div className="text-muted">{customer.phone}</div>
                </td>
                <td>{customer.totalOrders}</td>
                <td>${customer.totalSpent}</td>
                <td>{customer.lastOrder}</td>
                <td>
                  <span className={`status-badge ${customer.status}`}>
                    {customer.status}
                  </span>
                </td>
                <td>
                  <button className="btn-icon">👁️</button>
                  <button className="btn-icon">✉️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCustomers;
