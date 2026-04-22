import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, PlusCircle, User, Home } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userRole = localStorage.getItem("role"); // admin or user
  const userName = localStorage.getItem("currentUser") || "Guest";

  const handleLogout = () => {
    localStorage.clear(); // Saara session khatam karne ke liye
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-100 py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-black text-green-600 tracking-tighter">
          Eco<span className="text-gray-900">Blog</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="font-bold text-gray-500 hover:text-green-600 transition flex items-center gap-2">
            <Home size={18} /> Home
          </Link>
          
          {isLoggedIn ? (
            <div className="flex items-center gap-4 border-l pl-6 ml-2 border-gray-100">
              {/* SIRF ADMIN CREATE KAR SAKTA HAI */}
              {userRole === "admin" && (
                <Link to="/create" className="flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-gray-900 transition-all shadow-md">
                  <PlusCircle size={18} /> Create Story
                </Link>
              )}
              
              {/* USER NAME TAG */}
              <div className="flex items-center gap-2 text-gray-700 font-bold bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-100">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                   <User size={16} />
                </div>
                <span>{userName}</span>
              </div>

              {/* LOGOUT BUTTON */}
              <button onClick={handleLogout} className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                <LogOut size={22} />
              </button>
            </div>
          ) : (
            <div className="flex gap-4">
              <Link to="/login" className="font-bold text-gray-500 hover:text-green-600 transition py-2">Login</Link>
              <Link to="/register" className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-green-600 transition-all shadow-md">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;