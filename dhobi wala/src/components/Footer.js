import React from 'react';
import '../styles/App.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <i className="fas fa-tshirt"></i>
              <span>Dohbi Wala</span>
            </div>
            <p>Professional laundry service with doorstep pickup and delivery across Patna, Bihar. Quality care for your clothes.</p>
            
            <div className="social-links">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="https://wa.me/919640112345" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#hero" onClick={() => document.getElementById('hero').scrollIntoView({ behavior: 'smooth' })}>Home</a></li>
              <li><a href="#services" onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}>Services</a></li>
              <li><a href="#booking" onClick={() => document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })}>Book Now</a></li>
              <li><a href="#faq" onClick={() => document.getElementById('faq').scrollIntoView({ behavior: 'smooth' })}>FAQ</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Our Services</h3>
            <ul>
              <li>Wash & Fold</li>
              <li>Dry Cleaning</li>
              <li>Iron & Press</li>
              <li>Shoe Cleaning</li>
              <li>Bulk Laundry</li>
              <li>Express Service</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Contact Info</h3>
            <div className="contact-info">
              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <div>
                  <strong>Phone</strong>
                  <span>+91 9640112345</span>
                </div>
              </div>
              
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <strong>Email</strong>
                  <span>info@dohbiwala.com</span>
                </div>
              </div>
              
              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <strong>Service Areas</strong>
                  <span>All major areas in Patna, Bihar</span>
                </div>
              </div>
              
              <div className="contact-item">
                <i className="fas fa-clock"></i>
                <div>
                  <strong>Working Hours</strong>
                  <span>Mon-Sun: 8:00 AM - 8:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Dohbi Wala. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Refund Policy</a>
            </div>
          </div>
          
          <button className="back-to-top" onClick={scrollToTop}>
            <i className="fas fa-arrow-up"></i>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
