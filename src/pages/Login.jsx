import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, User, Lock } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Check registered user from localStorage
    const registeredUser = JSON.parse(localStorage.getItem("user_data"));

    // Logic: Match Registered User OR Admin
    if (registeredUser && formData.username === registeredUser.username && formData.password === registeredUser.password) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "user"); // Role set as user
      localStorage.setItem("currentUser", registeredUser.username);
      navigate("/");
    } 
    else if (formData.username === "admin" && formData.password === "12345") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "admin"); // Role set as admin
      localStorage.setItem("currentUser", "Admin");
      navigate("/");
    } 
    else {
      alert("Invalid Credentials! Please register or use admin/12345");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 w-full max-w-md">
        <div className="text-center mb-10">
          <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <LogIn className="text-green-600" size={30} />
          </div>
          <h2 className="text-3xl font-black text-gray-900">Welcome Back</h2>
          <p className="text-gray-400 font-bold mt-2">Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input required type="text" placeholder="Username" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:border-green-500 font-bold"
              onChange={(e) => setFormData({...formData, username: e.target.value})} />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input required type="password" placeholder="Password" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:border-green-500 font-bold"
              onChange={(e) => setFormData({...formData, password: e.target.value})} />
          </div>

          <button type="submit" className="w-full bg-gray-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-green-600 transition-all shadow-lg active:scale-95">
            Login Now
          </button>
        </form>
        <p className="text-center mt-8 text-gray-500 font-bold">
          Don't have an account? <Link to="/register" className="text-green-600 hover:underline">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;