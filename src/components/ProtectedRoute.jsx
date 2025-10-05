import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    // if any users exist in localStorage
    const users = JSON.parse(localStorage.getItem('movieAppUsers') || '[]');
    
    // If no users exist, redirect to signup 
    // If users exist but not logged in, redirect to login
    return <Navigate to={users.length === 0 ? '/signup' : '/login'} replace />;
  }

  return children;
}
