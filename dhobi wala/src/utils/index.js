// Utilities for Dohbi Wala

/**
 * Format Date object to "YYYY-MM-DD"
 * @param {Date} date
 * @returns {String} formatted date string
 */
export function formatDate(date) {
  if (!(date instanceof Date)) return '';
  const year = date.getFullYear();
  const month = ('0'+(date.getMonth()+1)).slice(-2);
  const day = ('0'+date.getDate()).slice(-2);
  return `${year}-${month}-${day}`;
}

/**
 * Validate 10-digit Indian phone number
 * @param {string} phone
 * @returns {boolean}
 */
export function isValidIndianPhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}

/**
 * Validate email format
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  const regex = /\S+@\S+\.\S+/;
  return regex.test(email);
}
