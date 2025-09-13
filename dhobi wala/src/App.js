import React from 'react';

// Import components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import BookingForm from './components/BookingForm';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <BookingForm />
      <Testimonials />
      <FAQ />
      <Footer />
    </>
  );
};

export default App;
