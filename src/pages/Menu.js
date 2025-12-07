import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Menu.css';

const Menu = () => {
  const [dishes, setDishes] = useState([]);
  const [category, setCategory] = useState('all');
  const [dietary, setDietary] = useState('all');

  useEffect(() => {
    // Mock data - replace with API call
    const mockDishes = [
      { id: 1, name: 'Grilled Salmon', category: 'main', price: 32, dietary: 'pescatarian', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400' },
      { id: 2, name: 'Caesar Salad', category: 'appetizer', price: 12, dietary: 'vegetarian', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400' },
      { id: 3, name: 'Ribeye Steak', category: 'main', price: 45, dietary: 'none', image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400' },
      { id: 4, name: 'Chocolate Lava Cake', category: 'dessert', price: 10, dietary: 'vegetarian', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400' },
      { id: 5, name: 'Vegan Buddha Bowl', category: 'main', price: 18, dietary: 'vegan', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400' },
      { id: 6, name: 'Lobster Bisque', category: 'appetizer', price: 16, dietary: 'pescatarian', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400' }
    ];
    setDishes(mockDishes);
  }, []);

  const filteredDishes = dishes.filter(dish => {
    const categoryMatch = category === 'all' || dish.category === category;
    const dietaryMatch = dietary === 'all' || dish.dietary === dietary;
    return categoryMatch && dietaryMatch;
  });

  return (
    <div className="menu-page">
      <div className="menu-header">
        <h1>Our Menu</h1>
        <p>Discover our exquisite selection of dishes</p>
      </div>

      <div className="container">
        <div className="filters">
          <div className="filter-group">
            <label>Category:</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="all">All</option>
              <option value="appetizer">Appetizers</option>
              <option value="main">Main Course</option>
              <option value="dessert">Desserts</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Dietary:</label>
            <select value={dietary} onChange={(e) => setDietary(e.target.value)}>
              <option value="all">All</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="pescatarian">Pescatarian</option>
            </select>
          </div>
        </div>

        <div className="dishes-grid">
          {filteredDishes.map(dish => (
            <Link to={`/dish/${dish.id}`} key={dish.id} className="dish-card card">
              <img src={dish.image} alt={dish.name} />
              <div className="dish-info">
                <h3>{dish.name}</h3>
                <p className="category">{dish.category}</p>
                <p className="dietary">{dish.dietary}</p>
                <p className="price">${dish.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
