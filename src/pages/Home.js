import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Luxe Restaurant</h1>
          <p>Experience culinary excellence in an elegant atmosphere</p>
          <div className="hero-buttons">
            <Link to="/reservations" className="btn btn-primary">Book a Table</Link>
            <Link to="/menu" className="btn btn-secondary">View Menu</Link>
          </div>
        </div>
      </section>

      <section className="features container">
        <div className="feature-grid">
          <div className="feature-card card">
            <h3>🍽️ Fine Dining</h3>
            <p>Exquisite dishes crafted by award-winning chefs</p>
          </div>
          <div className="feature-card card">
            <h3>📅 Easy Booking</h3>
            <p>Reserve your table online in seconds</p>
          </div>
          <div className="feature-card card">
            <h3>🚚 Delivery</h3>
            <p>Enjoy our cuisine from the comfort of your home</p>
          </div>
          <div className="feature-card card">
            <h3>🎉 Private Events</h3>
            <p>Host your special occasions with us</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Ready to Experience Excellence?</h2>
          <Link to="/orders" className="btn btn-primary">Order Now</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
