import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getSession,
  isSessionValid,
  createSession as createAuthSession,
  clearSession,
  getRemainingSessionTime
} from '../utils/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [remainingTime, setRemainingTime] = useState(0);

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = () => {
      if (isSessionValid()) {
        const session = getSession();
        setUser(session.user);
        setRemainingTime(getRemainingSessionTime());
      } else {
        // Clear invalid session
        clearSession();
        setUser(null);
        setRemainingTime(0);
      }
      setLoading(false);
    };

    checkSession();
  }, []);

  // Session countdown timer
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(() => {
      const timeLeft = getRemainingSessionTime();
      setRemainingTime(timeLeft);

      // Auto logout when session expires
      if (timeLeft <= 0) {
        logout();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [user]);

  /**
   * Login user and create session
   * @param {Object} userData - User data object
   */
  const login = (userData) => {
    createAuthSession(userData);
    setUser({
      name: userData.name,
      email: userData.email
    });
    setRemainingTime(5 * 60); // 5 minutes in seconds
  };

  /**
   * Logout user and clear session
   */
  const logout = () => {
    clearSession();
    setUser(null);
    setRemainingTime(0);
  };

  /**
   * Update user information
   * @param {Object} updatedUser - Updated user data
   */
  const updateUserInfo = (updatedUser) => {
    setUser(updatedUser);
    
    // Update session
    const session = getSession();
    if (session) {
      session.user = updatedUser;
      localStorage.setItem('session', JSON.stringify(session));
    }
  };

  /**
   * Format remaining time as MM:SS
   * @returns {string} Formatted time string
   */
  const getFormattedTime = () => {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const value = {
    user,
    loading,
    remainingTime,
    isAuthenticated: !!user,
    login,
    logout,
    updateUserInfo,
    getFormattedTime
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
