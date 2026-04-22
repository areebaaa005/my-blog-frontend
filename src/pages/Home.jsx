import React, { useState, useEffect } from 'react';
import { Calendar, ArrowRight, Search, X, Trash2, Ghost } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INITIAL_POSTS } from '../data';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [posts, setPosts] = useState([]);
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem('all_eco_posts'));
    if (savedPosts && savedPosts.length > 0) {
      setPosts(savedPosts);
    } else {
      setPosts(INITIAL_POSTS);
      localStorage.setItem('all_eco_posts', JSON.stringify(INITIAL_POSTS));
    }
  }, []);

  const deletePost = (id, e) => {
    e.preventDefault(); 
    if (window.confirm("Delete this story permanently?")) {
      const updatedPosts = posts.filter(post => post.id !== id);
      setPosts(updatedPosts);
      localStorage.setItem('all_eco_posts', JSON.stringify(updatedPosts));
    }
  };

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-16 text-center">
        <h1 className="text-6xl font-black text-gray-900 mb-6 tracking-tight italic">
          Eco<span className="text-green-600 underline">Blog</span>
        </h1>
        
        <div className="max-w-2xl mx-auto">
          <div className="relative group">
            <Search className="absolute left-4 top-4 text-gray-300 group-focus-within:text-green-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search architecture, lifestyle..." 
              className="w-full pl-12 pr-12 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm outline-none focus:ring-4 focus:ring-green-50 transition-all text-gray-700 font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <X 
                className="absolute right-4 top-4 text-gray-400 cursor-pointer hover:text-red-500 transition-colors" 
                onClick={() => setSearchTerm("")} 
                size={20} 
              />
            )}
          </div>
        </div>
      </div>

      <div className="min-h-[400px]">
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-[2.5rem] border border-gray-50 overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col group relative">
                <div className="relative aspect-video overflow-hidden">
                  <img src={post.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="" />
                  <span className="absolute top-5 left-5 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-xl text-[10px] font-black text-green-700 uppercase tracking-widest shadow-sm">{post.category}</span>
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-3 text-[10px] text-gray-400 mb-4 font-bold uppercase tracking-widest">
                    <Calendar size={14} className="text-green-500"/> {post.date}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors line-clamp-2 leading-snug">{post.title}</h2>
                  <p className="text-gray-500 text-sm mb-8 line-clamp-2 italic leading-relaxed">"{post.excerpt}"</p>
                  
                  <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shadow-lg">{post.author[0]}</div>
                      <span className="text-xs font-black text-gray-800 uppercase tracking-tighter">{post.author}</span>
                    </div>
                    
                    <div className="flex gap-2">
                      {isLoggedIn && (
                        <button onClick={(e) => deletePost(post.id, e)} className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm">
                          <Trash2 size={18} />
                        </button>
                      )}
                      <Link to={`/blog/${post.id}`} className="p-3 bg-gray-50 text-gray-900 rounded-xl hover:bg-green-600 hover:text-white transition-all shadow-sm">
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-100 animate-in fade-in zoom-in duration-500">
            <div className="p-6 bg-white rounded-full shadow-sm mb-6 border border-gray-50">
              <Ghost size={60} className="text-gray-300 animate-bounce" />
            </div>
            <h3 className="text-3xl font-black text-gray-900 mb-6 tracking-tight text-center">Sorry, No Results Found!</h3>
            <button 
              onClick={() => setSearchTerm("")}
              className="bg-gray-900 text-white px-10 py-4 rounded-2xl font-black hover:bg-green-600 transition-all active:scale-95 shadow-xl shadow-gray-200"
            >
              Show All Stories
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;