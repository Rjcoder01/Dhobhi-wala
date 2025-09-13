import React, { useState, useEffect } from 'react';
import '../styles/App.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo" onClick={() => scrollToSection('hero')}>
          <i className="fas fa-tshirt"></i>
          <span>Dohbi Wala</span>
        </div>
        
        <div className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <button className="nav-link" onClick={() => scrollToSection('hero')}>
            <i className="fas fa-home"></i> Home
          </button>
          <button className="nav-link" onClick={() => scrollToSection('services')}>
            <i className="fas fa-concierge-bell"></i> Services
          </button>
          <button className="nav-link" onClick={() => scrollToSection('booking')}>
            <i className="fas fa-calendar-alt"></i> Booking
          </button>
          <button className="nav-link" onClick={() => scrollToSection('faq')}>
            <i className="fas fa-question-circle"></i> FAQ
          </button>
          <button className="nav-link" onClick={() => scrollToSection('contact')}>
            <i className="fas fa-phone"></i> Contact
          </button>
        </div>

        <button 
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
