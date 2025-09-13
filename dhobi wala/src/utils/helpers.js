export const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
};

export const formatDate = (date) => {
  const options = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return new Date(date).toLocaleDateString('en-IN', options);
};

export const formatPrice = (price) => {
  return `₹${price}`;
};

export const getCurrentDate = () => {
  return new Date().toISOString().split('T')[0];
};
