import React, { useState } from 'react';

const AdminOrders = () => {
  const [filter, setFilter] = useState('all');
  const [orders, setOrders] = useState([
    {
      id: 'ORD-1234',
      customer: { name: 'John Smith', phone: '(555) 123-4567', email: 'john@email.com' },
      items: [
        { name: 'Grilled Salmon', quantity: 2, price: 32 },
        { name: 'Caesar Salad', quantity: 1, price: 12 }
      ],
      total: 76,
      type: 'delivery',
      address: '123 Main St, Apt 4B',
      status: 'preparing',
      time: '2024-12-07 14:30',
      notes: 'No onions please'
    },
    {
      id: 'ORD-1235',
      customer: { name: 'Sarah Johnson', phone: '(555) 234-5678', email: 'sarah@email.com' },
      items: [
        { name: 'Ribeye Steak', quantity: 1, price: 45 },
        { name: 'Chocolate Lava Cake', quantity: 2, price: 10 }
      ],
      total: 65,
      type: 'pickup',
      status: 'ready',
      time: '2024-12-07 14:15',
      notes: ''
    },
    {
      id: 'ORD-1236',
      customer: { name: 'Mike Brown', phone: '(555) 345-6789', email: 'mike@email.com' },
      items: [
        { name: 'Vegan Buddha Bowl', quantity: 3, price: 18 }
      ],
      total: 54,
      type: 'delivery',
      address: '456 Oak Ave',
      status: 'pending',
      time: '2024-12-07 14:45',
      notes: 'Ring doorbell twice'
    }
  ]);

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter);

  return (
    <div className="admin-orders">
      <div className="admin-header">
        <h1>Order Management</h1>
        <p>Manage all customer orders</p>
      </div>

      <div className="orders-filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Orders ({orders.length})
        </button>
        <button 
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending ({orders.filter(o => o.status === 'pending').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'preparing' ? 'active' : ''}`}
          onClick={() => setFilter('preparing')}
        >
          Preparing ({orders.filter(o => o.status === 'preparing').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'ready' ? 'active' : ''}`}
          onClick={() => setFilter('ready')}
        >
          Ready ({orders.filter(o => o.status === 'ready').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      <div className="orders-grid">
        {filteredOrders.map(order => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div>
                <h3>{order.id}</h3>
                <p className="order-time">⏰ {order.time}</p>
              </div>
              <span className={`status-badge ${order.status}`}>
                {order.status}
              </span>
            </div>

            <div className="order-customer">
              <h4>👤 Customer Information</h4>
              <p><strong>{order.customer.name}</strong></p>
              <p>📞 {order.customer.phone}</p>
              <p>✉️ {order.customer.email}</p>
            </div>

            <div className="order-items">
              <h4>🍽️ Order Items</h4>
              {order.items.map((item, idx) => (
                <div key={idx} className="item-row">
                  <span>{item.quantity}x {item.name}</span>
                  <span>${item.price * item.quantity}</span>
                </div>
              ))}
              <div className="item-total">
                <strong>Total:</strong>
                <strong>${order.total}</strong>
              </div>
            </div>

            <div className="order-delivery">
              <h4>{order.type === 'delivery' ? '🚚 Delivery' : '🏃 Pickup'}</h4>
              {order.type === 'delivery' && <p>{order.address}</p>}
              {order.notes && (
                <p className="order-notes">📝 Note: {order.notes}</p>
              )}
            </div>

            <div className="order-actions">
              {order.status === 'pending' && (
                <button 
                  className="btn btn-primary"
                  onClick={() => updateOrderStatus(order.id, 'preparing')}
                >
                  Accept Order
                </button>
              )}
              {order.status === 'preparing' && (
                <button 
                  className="btn btn-primary"
                  onClick={() => updateOrderStatus(order.id, 'ready')}
                >
                  Mark as Ready
                </button>
              )}
              {order.status === 'ready' && (
                <button 
                  className="btn btn-primary"
                  onClick={() => updateOrderStatus(order.id, 'completed')}
                >
                  Complete Order
                </button>
              )}
              <button className="btn btn-secondary">Print Receipt</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminOrders;
