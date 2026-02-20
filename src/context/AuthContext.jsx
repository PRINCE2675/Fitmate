import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Create context
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage('fitmate-user', null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in
  useEffect(() => {
    // Simulate checking auth state
    const checkAuthState = () => {
      setLoading(false);
    };
    
    checkAuthState();
  }, []);

  // Register a new user
  const register = (userData) => {
    try {
      // In a real app, this would be an API call
      const newUser = {
        id: uuidv4(),
        ...userData,
        createdAt: new Date().toISOString()
      };
      
      setUser(newUser);
      toast.success('Account created successfully!');
      return { success: true, user: newUser };
    } catch (error) {
      toast.error('Failed to create account');
      return { success: false, error: error.message };
    }
  };

  // Login user
  const login = (email, password) => {
    try {
      // In a real app, this would validate against an API
      // For demo purposes, we'll accept any credentials
      if (!email || !password) {
        throw new Error('Email and password are required');
      }
      
      const demoUser = {
        id: uuidv4(),
        email,
        name: email.split('@')[0],
        createdAt: new Date().toISOString()
      };
      
      setUser(demoUser);
      toast.success('Logged in successfully!');
      return { success: true, user: demoUser };
    } catch (error) {
      toast.error(error.message || 'Login failed');
      return { success: false, error: error.message };
    }
  };

  // Logout user
  const logout = () => {
    setUser(null);
    toast.success('Logged out successfully');
  };

  // Update user profile
  const updateProfile = (updates) => {
    try {
      if (!user) {
        throw new Error('No user logged in');
      }
      
      const updatedUser = { ...user, ...updates, updatedAt: new Date().toISOString() };
      setUser(updatedUser);
      toast.success('Profile updated successfully');
      return { success: true, user: updatedUser };
    } catch (error) {
      toast.error(error.message || 'Failed to update profile');
      return { success: false, error: error.message };
    }
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        loading, 
        register, 
        login, 
        logout, 
        updateProfile 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};