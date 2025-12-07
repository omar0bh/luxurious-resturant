import React, { useState } from 'react';

const AdminMenu = () => {
  const [dishes, setDishes] = useState([
    { id: 1, name: 'Grilled Salmon', category: 'main', price: 32, available: true, stock: 15 },
    { id: 2, name: 'Caesar Salad', category: 'appetizer', price: 12, available: true, stock: 25 },
    { id: 3, name: 'Ribeye Steak', category: 'main', price: 45, available: true, stock: 8 },
    { id: 4, name: 'Chocolate Lava Cake', category: 'dessert', price: 10, available: true, stock: 20 },
    { id: 5, name: 'Vegan Buddha Bowl', category: 'main', price: 18, available: false, stock: 0 },
    { id: 6, name: 'Lobster Bisque', category: 'appetizer', price: 16, available: true, stock: 12 }
  ]);

  const toggleAvailability = (dishId) => {
    setDishes(dishes.map(dish => 
      dish.id === dishId ? { ...dish, available: !dish.available } : dish
    ));
  };

  const deleteDish = (dishId) => {
    if (window.confirm('Are you sure you want to delete this dish?')) {
      setDishes(dishes.filter(dish => dish.id !== dishId));
    }
  };

  return (
    <div className="admin-menu">
      <div className="admin-header">
        <div>
          <h1>Menu Management</h1>
          <p>Manage dishes, pricing, and availability</p>
        </div>
        <button className="btn btn-primary" onClick={() => alert('Add dish feature coming soon')}>
          + Add New Dish
        </button>
      </div>

      <div className="menu-stats">
        <div className="stat-box">
          <h3>{dishes.length}</h3>
          <p>Total Dishes</p>
        </div>
        <div className="stat-box">
          <h3>{dishes.filter(d => d.available).length}</h3>
          <p>Available</p>
        </div>
        <div className="stat-box">
          <h3>{dishes.filter(d => d.stock < 10).length}</h3>
          <p>Low Stock</p>
        </div>
      </div>

      <div className="dishes-table">
        <table>
          <thead>
            <tr>
              <th>Dish Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {dishes.map(dish => (
              <tr key={dish.id} className={!dish.available ? 'unavailable' : ''}>
                <td><strong>{dish.name}</strong></td>
                <td><span className="category-badge">{dish.category}</span></td>
                <td>${dish.price}</td>
                <td>
                  <span className={dish.stock < 10 ? 'low-stock' : ''}>
                    {dish.stock} units
                  </span>
                </td>
                <td>
                  <button 
                    className={`toggle-btn ${dish.available ? 'active' : ''}`}
                    onClick={() => toggleAvailability(dish.id)}
                  >
                    {dish.available ? '✓ Available' : '✗ Unavailable'}
                  </button>
                </td>
                <td>
                  <button className="btn-icon" onClick={() => alert('Edit feature coming soon')}>
                    ✏️
                  </button>
                  <button className="btn-icon" onClick={() => deleteDish(dish.id)}>
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminMenu;
