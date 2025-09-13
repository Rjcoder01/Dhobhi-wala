export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^\d{10}$/;
  return phoneRegex.test(phone);
};

export const validateForm = (formData) => {
  const errors = {};
  
  if (!formData.name?.trim()) {
    errors.name = 'Name is required';
  }
  
  if (!formData.service) {
    errors.service = 'Please select a service';
  }
  
  if (!formData.date) {
    errors.date = 'Date is required';
  }
  
  if (!formData.contact?.trim()) {
    errors.contact = 'Contact number is required';
  } else if (!validatePhone(formData.contact)) {
    errors.contact = 'Please enter a valid 10-digit number';
  }
  
  if (!formData.address?.trim()) {
    errors.address = 'Address is required';
  }
  
  return errors;
};
