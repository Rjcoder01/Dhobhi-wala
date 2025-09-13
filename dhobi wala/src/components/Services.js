import React, { useState } from 'react';
import '../styles/App.css';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 1,
      icon: "fas fa-tshirt",
      title: "Wash & Fold",
      price: "₹40/kg",
      description: "Gentle machine wash with premium detergents and fabric softeners",
      features: ["Machine wash", "Fabric softener", "Folded neatly", "24-hour service"],
      duration: "24 hours",
      color: "#3287c2"
    },
    {
      id: 2,
      icon: "fas fa-spray-can",
      title: "Dry Clean",
      price: "₹99/item",
      description: "Professional dry cleaning for delicate and formal wear",
      features: ["Chemical cleaning", "Stain removal", "Professional press", "Garment care"],
      duration: "48 hours",
      color: "#e74c3c"
    },
    {
      id: 3,
      icon: "fas fa-burn",
      title: "Iron & Press",
      price: "₹14/item",
      description: "Crisp ironing and professional pressing for all fabrics",
      features: ["Steam ironing", "Crease removal", "Collar shaping", "Same day service"],
      duration: "Same day",
      color: "#f39c12"
    },
    {
      id: 4,
      icon: "fas fa-shoe-prints",
      title: "Shoe Cleaning",
      price: "₹150/pair",
      description: "Deep cleaning and conditioning for all types of footwear",
      features: ["Deep cleaning", "Conditioning", "Odor removal", "Polish included"],
      duration: "24 hours",
      color: "#27ae60"
    }
  ];

  const handleServiceClick = (service) => {
    setSelectedService(selectedService?.id === service.id ? null : service);
  };

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>Professional laundry care for every need</p>
        </div>
        
        <div className="services-grid">
          {services.map((service) => (
            <div 
              key={service.id}
              className={`service-card ${selectedService?.id === service.id ? 'active' : ''}`}
              onClick={() => handleServiceClick(service)}
              style={{'--service-color': service.color}}
            >
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              
              <div className="service-content">
                <h3>{service.title}</h3>
                <div className="service-price">{service.price}</div>
                <p>{service.description}</p>
                
                <div className="service-duration">
                  <i className="fas fa-clock"></i>
                  <span>{service.duration}</span>
                </div>
                
                {selectedService?.id === service.id && (
                  <div className="service-features">
                    <h4>What's included:</h4>
                    <ul>
                      {service.features.map((feature, index) => (
                        <li key={index}>
                          <i className="fas fa-check"></i>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <button className="service-btn">
                  {selectedService?.id === service.id ? 'Hide Details' : 'View Details'}
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="services-cta">
          <h3>Need a custom package?</h3>
          <p>Contact us for bulk orders and special requirements</p>
          <button className="btn-primary" onClick={() => 
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })
          }>
            <i className="fas fa-phone"></i>
            Get Custom Quote
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
