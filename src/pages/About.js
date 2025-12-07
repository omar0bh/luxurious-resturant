import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-header">
        <h1>About Luxe Restaurant</h1>
        <p>Our Story, Our Passion</p>
      </div>

      <div className="container">
        <section className="about-section">
          <div className="about-content">
            <h2>Our Story</h2>
            <p>
              Founded in 2010, Luxe Restaurant has been serving exceptional cuisine 
              in an elegant atmosphere for over a decade. Our award-winning chefs 
              combine traditional techniques with modern innovation to create 
              unforgettable dining experiences.
            </p>
          </div>
        </section>

        <section className="team-section">
          <h2>Our Team</h2>
          <div className="team-grid">
            <div className="team-member card">
              <h3>Chef Michael Anderson</h3>
              <p className="role">Executive Chef</p>
              <p>20+ years of culinary excellence</p>
            </div>
            <div className="team-member card">
              <h3>Sarah Johnson</h3>
              <p className="role">Restaurant Manager</p>
              <p>Ensuring every visit is perfect</p>
            </div>
            <div className="team-member card">
              <h3>David Chen</h3>
              <p className="role">Sommelier</p>
              <p>Curating the finest wine selection</p>
            </div>
          </div>
        </section>

        <section className="values-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card card">
              <h3>🌟 Quality</h3>
              <p>Only the finest ingredients</p>
            </div>
            <div className="value-card card">
              <h3>🤝 Service</h3>
              <p>Exceptional hospitality</p>
            </div>
            <div className="value-card card">
              <h3>🌱 Sustainability</h3>
              <p>Locally sourced, eco-friendly</p>
            </div>
            <div className="value-card card">
              <h3>💡 Innovation</h3>
              <p>Constantly evolving our menu</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
