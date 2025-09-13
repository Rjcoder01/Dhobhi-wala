import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  const scrollToBooking = () => {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToServices = () => {
    document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fas fa-star"></i>
            <span>Trusted by 500+ Customers</span>
          </div>
          
          <h1 className="hero-title">
            <span className="hero-title-main">Dohbi Wala</span>
            <span className="hero-title-sub">Professional Laundry Service</span>
          </h1>
          
          <p className="hero-description">
            Experience premium laundry care with doorstep pickup and delivery. 
            We provide gentle washing, expert dry cleaning, and crisp ironing services 
            across Patna, Bihar.
          </p>
          
          <div className="hero-features">
            <div className="feature-item">
              <i className="fas fa-clock"></i>
              <span>24-48 Hour Service</span>
            </div>
            <div className="feature-item">
              <i className="fas fa-truck"></i>
              <span>Free Pickup & Delivery</span>
            </div>
            <div className="feature-item">
              <i className="fas fa-shield-alt"></i>
              <span>Quality Guaranteed</span>
            </div>
          </div>
          
          <div className="hero-buttons">
            <button className="btn-primary" onClick={scrollToBooking}>
              <i className="fas fa-calendar-plus"></i>
              Book Service Now
            </button>
            <button className="btn-secondary" onClick={scrollToServices}>
              <i className="fas fa-info-circle"></i>
              View Services
            </button>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="hero-image-container">
            <img src="https://cdn-icons-png.flaticon.com/512/679/679922.png" alt="Laundry Service" />
            <div className="floating-card">
              <div className="card-content">
                <i className="fas fa-check-circle"></i>
                <div>
                  <h4>Quick Service</h4>
                  <p>Same day pickup available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
