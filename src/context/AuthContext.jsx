import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser, removeUser] = useLocalStorage('rider_user', null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, [user]);

  const login = (phoneNumber) => {
    // Mock login - in real app, this would verify OTP
    const existingUser = JSON.parse(localStorage.getItem('rider_user'));
    if (existingUser && existingUser.phone === phoneNumber) {
      setUser(existingUser);
      setIsAuthenticated(true);
      return { success: true };
    }
    return { success: false, error: 'User not found. Please sign up first.' };
  };

  const signup = (userData) => {
    const newUser = {
      ...userData,
      id: `user_${Date.now()}`,
      createdAt: new Date().toISOString(),
      rideOTP: Math.floor(100000 + Math.random() * 900000).toString() // 6-digit OTP
    };
    setUser(newUser);
    setIsAuthenticated(true);
    return { success: true, user: newUser };
  };

  const logout = () => {
    removeUser();
    setIsAuthenticated(false);
  };

  const updateUser = (updates) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    signup,
    logout,
    updateUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
