import { createContext, useState, useEffect } from 'react';
import { getCartFromStorage, saveCartToStorage } from '../utils/cart';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = getCartFromStorage();
    setCart(savedCart);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    saveCartToStorage(cart);
  }, [cart]);

  /**
   * Add item to cart
   * If item exists, increase quantity
   * @param {Object} product - Product object to add
   */
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === product.id);
      
      if (existingItem) {
        // Item already in cart - increase quantity
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // New item - add to cart
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  /**
   * Remove item from cart
   * @param {number} productId - Product ID to remove
   */
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== productId));
  };

  /**
   * Increase item quantity
   * @param {number} productId - Product ID
   */
  const increaseQuantity = (productId) => {
    setCart((prevCart) =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  /**
   * Decrease item quantity
   * Remove item if quantity becomes 0
   * @param {number} productId - Product ID
   */
  const decreaseQuantity = (productId) => {
    setCart((prevCart) =>
      prevCart.map(item =>
        item.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  /**
   * Clear entire cart
   */
  const clearCart = () => {
    setCart([]);
  };

  /**
   * Get total number of items in cart
   * @returns {number} Total item count
   */
  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  /**
   * Get cart total price
   * @returns {number} Total price
   */
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  /**
   * Get subtotal for a specific item
   * @param {Object} item - Cart item
   * @returns {number} Item subtotal
   */
  const getItemSubtotal = (item) => {
    return item.price * item.quantity;
  };

  const value = {
    cart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    getCartCount,
    getCartTotal,
    getItemSubtotal
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
