import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './DishDetail.css';

const DishDetail = () => {
  const { id } = useParams();
  const [dish, setDish] = useState(null);

  useEffect(() => {
    // Mock data - replace with API call
    const mockDish = {
      id,
      name: 'Grilled Salmon',
      category: 'main',
      price: 32,
      dietary: 'pescatarian',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800',
      description: 'Fresh Atlantic salmon grilled to perfection, served with seasonal vegetables and lemon butter sauce.',
      allergens: ['Fish', 'Dairy'],
      nutrition: { calories: 450, protein: '35g', carbs: '12g', fat: '28g' },
      available: true
    };
    setDish(mockDish);
  }, [id]);

  if (!dish) return <div className="loading">Loading...</div>;

  return (
    <div className="dish-detail">
      <div className="container">
        <Link to="/menu" className="back-link">← Back to Menu</Link>
        
        <div className="detail-content">
          <div className="detail-image">
            <img src={dish.image} alt={dish.name} />
          </div>
          
          <div className="detail-info">
            <h1>{dish.name}</h1>
            <p className="price">${dish.price}</p>
            <p className="description">{dish.description}</p>
            
            <div className="badges">
              <span className="badge">{dish.category}</span>
              <span className="badge dietary">{dish.dietary}</span>
              {dish.available && <span className="badge available">Available</span>}
            </div>
            
            <div className="nutrition">
              <h3>Nutritional Information</h3>
              <ul>
                <li>Calories: {dish.nutrition.calories}</li>
                <li>Protein: {dish.nutrition.protein}</li>
                <li>Carbs: {dish.nutrition.carbs}</li>
                <li>Fat: {dish.nutrition.fat}</li>
              </ul>
            </div>
            
            <div className="allergens">
              <h3>Allergens</h3>
              <p>{dish.allergens.join(', ')}</p>
            </div>
            
            <div className="actions">
              <Link to="/orders" className="btn btn-primary">Order Now</Link>
              <Link to="/reservations" className="btn btn-secondary">Reserve Table</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishDetail;
