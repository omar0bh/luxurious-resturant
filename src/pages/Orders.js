import React, { useState } from 'react';
import './Orders.css';

const Orders = () => {
  const [orderType, setOrderType] = useState('delivery');
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState('');

  const mockItems = [
    { id: 1, name: 'Grilled Salmon', price: 32 },
    { id: 2, name: 'Caesar Salad', price: 12 },
    { id: 3, name: 'Ribeye Steak', price: 45 }
  ];

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1>Order Online</h1>
        <p>Enjoy our cuisine at home</p>
      </div>

      <div className="container">
        <div className="order-type">
          <button 
            className={`btn ${orderType === 'delivery' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setOrderType('delivery')}
          >
            🚚 Delivery
          </button>
          <button 
            className={`btn ${orderType === 'pickup' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setOrderType('pickup')}
          >
            🏃 Pickup
          </button>
        </div>

        <div className="order-content">
          <div className="menu-items">
            <h2>Available Items</h2>
            {mockItems.map(item => (
              <div key={item.id} className="order-item card">
                <div>
                  <h3>{item.name}</h3>
                  <p className="price">${item.price}</p>
                </div>
                <button onClick={() => addToCart(item)} className="btn btn-primary">Add</button>
              </div>
            ))}
          </div>

          <div className="cart card">
            <h2>Your Cart</h2>
            {cart.length === 0 ? (
              <p>Cart is empty</p>
            ) : (
              <>
                {cart.map((item, idx) => (
                  <div key={idx} className="cart-item">
                    <span>{item.name}</span>
                    <span>${item.price}</span>
                  </div>
                ))}
                <div className="cart-total">
                  <strong>Total: ${total}</strong>
                </div>
                
                {orderType === 'delivery' && (
                  <input
                    type="text"
                    placeholder="Delivery address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                )}
                
                <button className="btn btn-primary">Place Order</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;
