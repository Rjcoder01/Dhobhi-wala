import React, { useState } from 'react';
import '../styles/App.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "How do I schedule a pickup?",
      answer: "You can schedule a pickup through our booking form above, call us at 9640112345, or WhatsApp us. We'll confirm the pickup time within 30 minutes of your booking."
    },
    {
      question: "What are your service areas in Patna?",
      answer: "We cover all major areas in Patna including Boring Road, Kankarbagh, Fraser Road, Patliputra Colony, Mahendru, Dak Bungalow Road, Exhibition Road, and surrounding areas."
    },
    {
      question: "How long does each service take?",
      answer: "Wash & Fold: 24 hours, Dry Cleaning: 48 hours, Iron & Press: Same day (if picked up before 2 PM), Shoe Cleaning: 24 hours. Express service available for urgent orders."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash on delivery, UPI payments (Google Pay, PhonePe, Paytm), net banking, and all major debit/credit cards. Payment is collected at the time of delivery."
    },
    {
      question: "Do you provide pickup and delivery for free?",
      answer: "Yes! Free pickup and delivery is included for all orders above ₹200. For orders below ₹200, a nominal delivery charge of ₹30 applies."
    },
    {
      question: "What if I'm not satisfied with the service?",
      answer: "We offer 100% satisfaction guarantee. If you're not happy with our service, we'll redo it for free or provide a full refund. Customer satisfaction is our top priority."
    },
    {
      question: "How do you handle delicate fabrics?",
      answer: "We have specialized processes for delicate fabrics like silk, wool, and cashmere. Our trained professionals use appropriate detergents and techniques to ensure your clothes are handled with care."
    },
    {
      question: "Can you remove tough stains?",
      answer: "Yes, we specialize in stain removal using professional-grade spot treatments. While we can't guarantee 100% removal for all stains, our success rate is over 95% for most common stains."
    },
    {
      question: "Do you offer bulk discounts?",
      answer: "Yes! We offer special rates for bulk orders (above 10kg), corporate clients, and regular customers. Contact us for custom pricing based on your requirements."
    },
    {
      question: "What happens if my clothes are damaged?",
      answer: "In the rare case of damage due to our negligence, we provide full compensation based on the garment's value. We maintain insurance coverage and detailed care instructions for all items."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <div className="section-header">
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common questions about our laundry services</p>
        </div>
        
        <div className="faq-container">
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${activeIndex === index ? 'active' : ''}`}
              >
                <div 
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3>{faq.question}</h3>
                  <i className={`fas ${activeIndex === index ? 'fa-minus' : 'fa-plus'}`}></i>
                </div>
                
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="faq-contact">
            <div className="contact-card">
              <i className="fas fa-headset"></i>
              <h3>Still have questions?</h3>
              <p>Our customer service team is here to help you 24/7</p>
              
              <div className="contact-options">
                <a href="tel:9640112345" className="contact-btn">
                  <i className="fas fa-phone"></i>
                  Call Us Now
                </a>
                
                <a 
                  href="https://wa.me/919640112345?text=Hi, I have a question about your laundry services" 
                  className="contact-btn whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-whatsapp"></i>
                  WhatsApp Us
                </a>
                
                <button 
                  className="contact-btn"
                  onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                >
                  <i className="fas fa-envelope"></i>
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
