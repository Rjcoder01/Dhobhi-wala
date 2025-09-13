import React from 'react';
import '../styles/Testimonials.css';

function Testimonials() {
  const testimonialData = [
    {
      id: 1,
      name: "Ravi S.",
      location: "Boring Road, Patna",
      review: "Superb doorstep service. Very fast and clothes smell fresh!",
      rating: 5
    },
    {
      id: 2,
      name: "Priya K.",
      location: "Kankarbagh, Patna",
      review: "Dry cleaning was perfect. Will use again.",
      rating: 5
    },
    {
      id: 3,
      name: "Arjun T.",
      location: "Bailey Road, Patna",
      review: "Affordable washing and great ironing.",
      rating: 4
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span 
        key={index} 
        className={`star ${index < rating ? 'filled' : ''}`}
      >
        ★
      </span>
    ));
  };

  return (
    <section id="testimonials" className="testimonials">
      <div className="testimonials-container">
        <h2 className="testimonials-title">What Our Customers Say</h2>
        <div className="testimonials-grid">
          {testimonialData.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-rating">
                {renderStars(testimonial.rating)}
              </div>
              <p className="testimonial-review">"{testimonial.review}"</p>
              <div className="testimonial-author">
                <h4 className="author-name">{testimonial.name}</h4>
                <p className="author-location">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
