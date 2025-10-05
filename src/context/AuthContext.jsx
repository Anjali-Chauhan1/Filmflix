import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCurrentUser, login as authLogin, signup as authSignup, logout as authLogout } from '../utils/auth';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);
    setLoading(false);
  }, []);

  const login = (credentials) => {
    authLogin(credentials);
    setCurrentUser(getCurrentUser());
  };

  const signup = (userData) => {
    authSignup(userData);
    setCurrentUser(getCurrentUser());
  };

  const logout = () => {
    authLogout();
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    login,
    signup,
    logout,
    isAuthenticated: !!currentUser
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
