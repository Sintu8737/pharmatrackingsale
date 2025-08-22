import React, { createContext, useContext, useState, useEffect } from 'react';
import { users } from '../data/dummyData';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    const user = users.find(u => 
      (u.username === username || u.email === username) && u.password === password
    );
    
    if (user) {
      const userWithoutPassword = { ...user };
      delete userWithoutPassword.password;
      setCurrentUser(userWithoutPassword);
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      return { success: true, user: userWithoutPassword };
    }
    
    return { success: false, message: 'Invalid username or password' };
  };

  const register = (userData) => {
    // Check if username or email already exists
    const existingUser = users.find(u => 
      u.username === userData.username || u.email === userData.email
    );
    
    if (existingUser) {
      return { 
        success: false, 
        message: 'Username or email already exists' 
      };
    }

    // Create new user
    const newUser = {
      id: users.length + 1,
      ...userData,
      role: userData.role || 'sales_rep'
    };

    // Add to users array (in real app, this would be saved to database)
    users.push(newUser);

    const userWithoutPassword = { ...newUser };
    delete userWithoutPassword.password;
    setCurrentUser(userWithoutPassword);
    localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
    
    return { success: true, user: userWithoutPassword };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const isManager = () => {
    return currentUser && currentUser.role === 'manager';
  };

  const isSalesRep = () => {
    return currentUser && currentUser.role === 'sales_rep';
  };

  const value = {
    currentUser,
    login,
    register,
    logout,
    isManager,
    isSalesRep,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
