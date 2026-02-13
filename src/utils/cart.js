// Cart utility functions for localStorage persistence

const CART_STORAGE_KEY = 'cart';

/**
 * Get cart from localStorage
 * @returns {Array} Array of cart items
 */
export const getCartFromStorage = () => {
  const cart = localStorage.getItem(CART_STORAGE_KEY);
  return cart ? JSON.parse(cart) : [];
};

/**
 * Save cart to localStorage
 * @param {Array} cart - Array of cart items
 */
export const saveCartToStorage = (cart) => {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
};

/**
 * Clear cart from localStorage
 */
export const clearCartFromStorage = () => {
  localStorage.removeItem(CART_STORAGE_KEY);
};
