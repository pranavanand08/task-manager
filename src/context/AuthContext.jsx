import React, { createContext, useState, useEffect, useContext } from 'react';
import {
  getStoredUsers,
  saveStoredUsers,
  getStoredCurrentUser,
  setStoredCurrentUser,
  removeStoredCurrentUser,
} from '../utils/localStorage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading to show the loading spinner
    const timer = setTimeout(() => {
      const storedUser = getStoredCurrentUser();
      if (storedUser) {
        setUser(storedUser);
      }
      setLoading(false);
    }, 800); // 800ms delay to make loader visible

    return () => clearTimeout(timer);
  }, []);

  const login = (email, password) => {
    const users = getStoredUsers();
    const foundUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (foundUser) {
      // Don't save password in the current session state for safety
      const { password, ...userSession } = foundUser;
      setUser(userSession);
      setStoredCurrentUser(userSession);
      return { success: true };
    }

    return { success: false, message: 'Invalid email or password' };
  };

  const register = (name, email, password) => {
    const users = getStoredUsers();
    const emailExists = users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (emailExists) {
      return { success: false, message: 'Email is already registered' };
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email: email.toLowerCase(),
      password,
    };

    const updatedUsers = [...users, newUser];
    saveStoredUsers(updatedUsers);

    // Auto login after registration
    const { password: _, ...userSession } = newUser;
    setUser(userSession);
    setStoredCurrentUser(userSession);

    return { success: true };
  };

  const logout = () => {
    removeStoredCurrentUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
