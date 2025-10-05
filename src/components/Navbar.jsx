import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="bg-slate-900 text-white p-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link
  to="/home"
  className="text-5xl font-extrabold text-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 
             drop-shadow-lg tracking-tight hover:scale-105 transition-transform duration-300"
>
  Filmflix
</Link>

        <div className="space-x-4 flex items-center">
          {currentUser && (
            <>
              <Link to="/home" className="hover:underline">
                Home
              </Link>
              <Link to="/watchlist" className="hover:underline">
                Watchlist
              </Link>
            </>
          )}
          {!currentUser ? (
            <>
              <Link to="/login" className="hover:underline">
                Login
              </Link>
              <Link to="/signup" className="hover:underline">
                Sign up
              </Link>
            </>
          ) : (
            <>
              <span className="text-sm font-medium">👤 {currentUser.name || currentUser.username}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
