import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  if (isAuthenticated) return <Navigate to="/home" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      login(credentials);
      navigate('/home');
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 rounded-lg shadow-lg bg-gray-800">
      <h2 className="text-2xl font-bold mb-4 text-white">Login</h2>
      {errorMsg && <div className="text-red-400 mb-2">{errorMsg}</div>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Username"
          value={credentials.username}
          onChange={e => setCredentials(prev => ({ ...prev, username: e.target.value }))}
          className="w-full border border-gray-600 px-3 py-2 rounded hover:border-gray-500 bg-gray-700 text-gray-100 placeholder-gray-400"
          autoComplete="off"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={credentials.password}
          onChange={e => setCredentials(prev => ({ ...prev, password: e.target.value }))}
          className="w-full border border-gray-600 px-3 py-2 rounded hover:border-gray-500 bg-gray-700 text-gray-100 placeholder-gray-400"
          autoComplete="new-password"
          required
        />
        <div className="flex gap-3 mt-2">
          <button 
            type="submit" 
            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-blue-600/50 hover:scale-105 transform"
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => navigate('/signup')}
            className="px-6 py-3 border-2 border-gray-600 rounded-lg hover:bg-gray-700 hover:border-gray-500 text-gray-100 font-medium transition-all duration-300"
          >
            Sign Up
          </button>
        </div>
        <p className="text-gray-400 text-sm text-center mt-4">
          Don't have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/signup')}
            className="text-blue-500 hover:text-blue-400 font-semibold hover:underline"
          >
            Create one here
          </button>
        </p>
      </form>
    </div>
  );
}
