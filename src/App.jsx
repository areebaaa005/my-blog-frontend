import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BlogDetails from './pages/BlogDetails';
import CreatePost from './pages/CreatePost';
import EditPost from './pages/EditPost'; // Naya Page Import kiya
import Login from './pages/Login';
import Register from './pages/Register'; // Naya Page Import kiya

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Navbar har page par dikhegi */}
        <Navbar />
        
        <main>
          <Routes>
            {/* Main Feed Page */}
            <Route path="/" element={<Home />} />
            
            {/* Blog Reading Page */}
            <Route path="/blog/:id" element={<BlogDetails />} />
            
            {/* Post Creation (Sirf Admin ke liye CreatePost mein logic hai) */}
            <Route path="/create" element={<CreatePost />} />
            
            {/* Post Editing (Naya Route - Sirf Admin ke liye) */}
            <Route path="/edit/:id" element={<EditPost />} />
            
            {/* Authentication Pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>

        {/* Footer (Optional) */}
        <footer className="py-10 text-center text-gray-400 text-sm font-bold">
          © {new Date().getFullYear()} EcoBlog. All rights reserved.
        </footer>
      </div>
    </Router>
  );
}

export default App;