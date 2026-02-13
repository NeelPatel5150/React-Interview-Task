// Authentication utility functions

/**
 * Store user data in localStorage
 * @param {Object} user - User object with name, email, password
 */
export const storeUser = (user) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));
};

/**
 * Get all registered users from localStorage
 * @returns {Array} Array of user objects
 */
export const getUsers = () => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
};

/**
 * Check if email already exists
 * @param {string} email
 * @returns {boolean}
 */
export const isEmailRegistered = (email) => {
  const users = getUsers();
  return users.some(user => user.email.toLowerCase() === email.toLowerCase());
};

/**
 * Authenticate user with email and password
 * @param {string} email
 * @param {string} password
 * @returns {Object|null} User object if authenticated, null otherwise
 */
export const authenticateUser = (email, password) => {
  const users = getUsers();
  return users.find(
    user => user.email.toLowerCase() === email.toLowerCase() && user.password === password
  ) || null;
};

/**
 * Create session in localStorage
 * @param {Object} user - User object
 */
export const createSession = (user) => {
  const session = {
    user: {
      name: user.name,
      email: user.email
    },
    timestamp: Date.now(),
    expiresIn: 5 * 60 * 1000 // 5 minutes in milliseconds
  };
  localStorage.setItem('session', JSON.stringify(session));
};

/**
 * Get current session from localStorage
 * @returns {Object|null} Session object or null
 */
export const getSession = () => {
  const session = localStorage.getItem('session');
  return session ? JSON.parse(session) : null;
};

/**
 * Check if session is valid (not expired)
 * @returns {boolean}
 */
export const isSessionValid = () => {
  const session = getSession();
  if (!session) return false;
  
  const currentTime = Date.now();
  const sessionAge = currentTime - session.timestamp;
  
  return sessionAge < session.expiresIn;
};

/**
 * Get remaining session time in seconds
 * @returns {number} Remaining time in seconds
 */
export const getRemainingSessionTime = () => {
  const session = getSession();
  if (!session) return 0;
  
  const currentTime = Date.now();
  const sessionAge = currentTime - session.timestamp;
  const remainingTime = session.expiresIn - sessionAge;
  
  return remainingTime > 0 ? Math.floor(remainingTime / 1000) : 0;
};

/**
 * Clear session from localStorage
 */
export const clearSession = () => {
  localStorage.removeItem('session');
};

/**
 * Update user data in localStorage
 * @param {string} oldEmail - Current email
 * @param {Object} updatedUser - Updated user object
 */
export const updateUser = (oldEmail, updatedUser) => {
  const users = getUsers();
  const userIndex = users.findIndex(user => user.email.toLowerCase() === oldEmail.toLowerCase());
  
  if (userIndex !== -1) {
    users[userIndex] = updatedUser;
    localStorage.setItem('users', JSON.stringify(users));
    
    // Update session if user is currently logged in
    const session = getSession();
    if (session && session.user.email.toLowerCase() === oldEmail.toLowerCase()) {
      session.user = {
        name: updatedUser.name,
        email: updatedUser.email
      };
      localStorage.setItem('session', JSON.stringify(session));
    }
  }
};
