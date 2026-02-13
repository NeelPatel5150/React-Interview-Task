import { createContext, useState, useCallback } from 'react';

export const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  /**
   * Show a toast notification
   * @param {string} message - Toast message
   * @param {string} type - Toast type: 'success', 'error', 'info', 'warning'
   * @param {number} duration - Duration in milliseconds (default: 3000)
   */
  const showToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = Date.now() + Math.random();
    const newToast = {
      id,
      message,
      type,
      duration
    };

    setToasts(prev => [...prev, newToast]);

    // Auto remove after duration
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, []);

  /**
   * Remove a toast by id
   * @param {number} id - Toast id
   */
  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  /**
   * Show success toast
   */
  const success = useCallback((message, duration) => {
    showToast(message, 'success', duration);
  }, [showToast]);

  /**
   * Show error toast
   */
  const error = useCallback((message, duration) => {
    showToast(message, 'error', duration);
  }, [showToast]);

  /**
   * Show info toast
   */
  const info = useCallback((message, duration) => {
    showToast(message, 'info', duration);
  }, [showToast]);

  /**
   * Show warning toast
   */
  const warning = useCallback((message, duration) => {
    showToast(message, 'warning', duration);
  }, [showToast]);

  const value = {
    toasts,
    showToast,
    removeToast,
    success,
    error,
    info,
    warning
  };

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
};
