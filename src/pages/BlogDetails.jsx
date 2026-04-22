import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, Share2, ThumbsUp, MessageCircle, User, Edit3, Trash2 } from 'lucide-react';
import { INITIAL_POSTS } from '../data';

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentPost, setCurrentPost] = useState(null);
  
  // Role aur User Info
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userRole = localStorage.getItem("role");
  const currentUserName = localStorage.getItem("currentUser") || "Visitor";

  const interactionKey = `blog_${id}_interaction`;
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [showCopyMsg, setShowCopyMsg] = useState(false);

  useEffect(() => {
    // Post Data Load karna
    const allPosts = JSON.parse(localStorage.getItem('all_eco_posts')) || INITIAL_POSTS;
    const foundPost = allPosts.find(p => p.id === parseInt(id));
    if (foundPost) {
      setCurrentPost(foundPost);
    }

    // Likes aur Comments Load karna
    const savedInteraction = JSON.parse(localStorage.getItem(interactionKey));
    if (savedInteraction) {
      setLikes(savedInteraction.likes);
      setIsLiked(savedInteraction.isLiked);
      setComments(savedInteraction.comments);
    } else {
      setLikes(Math.floor(Math.random() * 50) + 100);
    }
  }, [id, interactionKey]);

  // Interaction save karna jab bhi Likes ya Comments change hon
  useEffect(() => {
    if (currentPost) {
      localStorage.setItem(interactionKey, JSON.stringify({ likes, isLiked, comments }));
    }
  }, [likes, isLiked, comments, interactionKey, currentPost]);

  const handleDelete = () => {
    if (window.confirm("Kya aap waqai is story ko delete karna chahte hain?")) {
      const allPosts = JSON.parse(localStorage.getItem('all_eco_posts')) || INITIAL_POSTS;
      const updatedPosts = allPosts.filter(p => p.id !== parseInt(id));
      localStorage.setItem('all_eco_posts', JSON.stringify(updatedPosts));
      navigate('/');
    }
  };

  const handleLike = () => {
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
    setIsLiked(!isLiked);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: currentPost.title, url: window.location.href }); } catch (err) {}
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShowCopyMsg(true);
      setTimeout(() => setShowCopyMsg(false), 2000);
    }
  };

  const postComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    
    // Yahan ab "Visitor" ki jagah login user ka naam aayega
    const newComment = { 
      id: Date.now(), 
      user: currentUserName, 
      text: commentText, 
      date: new Date().toLocaleDateString() 
    };
    
    setComments([newComment, ...comments]);
    setCommentText('');
  };

  if (!currentPost) return <div className="text-center py-20 font-bold text-gray-400">Loading Post...</div>;

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="max-w-4xl mx-auto px-6 pt-10">
        
        <div className="flex justify-between items-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-green-600 transition group">
            <div className="p-2 rounded-full bg-gray-50 group-hover:bg-green-50"><ChevronLeft size={20} /></div>
            Back to feed
          </Link>

          {/* ADMIN CONTROLS (Edit & Delete) */}
          {isLoggedIn && userRole === "admin" && (
            <div className="flex gap-3">
              <button 
                onClick={() => navigate(`/edit/${id}`)}
                className="flex items-center gap-2 bg-gray-100 text-gray-600 px-6 py-2 rounded-xl font-bold hover:bg-green-50 hover:text-green-600 transition-all"
              >
                <Edit3 size={18}/> Edit
              </button>
              <button 
                onClick={handleDelete}
                className="flex items-center gap-2 bg-red-50 text-red-600 px-6 py-2 rounded-xl font-bold hover:bg-red-600 hover:text-white transition-all"
              >
                <Trash2 size={18}/> Delete
              </button>
            </div>
          )}
        </div>
        
        {/* Main Image Section */}
        <div className="relative h-[450px] w-full mb-12">
          <img src={currentPost.image} alt="" className="w-full h-full object-cover rounded-[3rem] shadow-2xl" />
          <div className="absolute -bottom-6 right-12 flex gap-4">
            <button onClick={handleLike} className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold shadow-xl transition-all active:scale-90 ${isLiked ? 'bg-green-600 text-white' : 'bg-white text-gray-900 border border-gray-100'}`}>
              <ThumbsUp size={22} fill={isLiked ? "white" : "none"} strokeWidth={isLiked ? 0 : 2} /> {likes}
            </button>
            <div className="relative">
              <button onClick={handleShare} className="bg-white p-4 rounded-2xl text-gray-900 shadow-xl hover:bg-gray-50 border border-gray-100 transition-all active:scale-90">
                <Share2 size={26} />
              </button>
              {showCopyMsg && <div className="absolute -top-14 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-2 px-4 rounded-lg flex items-center gap-2 animate-bounce shadow-xl">Link Copied!</div>}
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="prose prose-xl text-gray-700 leading-relaxed mb-20 max-w-none">
          <span className="bg-green-100 text-green-700 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest mb-6 inline-block">{currentPost.category}</span>
          
          <h1 className="text-5xl font-black text-gray-900 mb-8 leading-tight">{currentPost.title}</h1>

          <p className="text-2xl font-medium text-gray-900 border-l-4 border-green-500 pl-6 py-2 bg-green-50/30 italic">
            "{currentPost.excerpt}"
          </p>

          {/* Actual Content - supporting HTML for bullets/formatting */}
          <div 
            className="mt-10 text-xl leading-relaxed text-gray-700"
            dangerouslySetInnerHTML={{ __html: currentPost.content || currentPost.excerpt }}
          />

          <div className="mt-12 pt-8 border-t border-gray-100">
             <p className="text-lg text-gray-500 font-medium italic">Story by <span className="text-gray-900 font-bold not-italic">{currentPost.author}</span> • Part of our {currentPost.category} series.</p>
          </div>
        </div>

        {/* Discussion Section */}
        <section className="bg-slate-50 rounded-[3rem] p-10 border border-gray-100">
          <h3 className="text-3xl font-black text-gray-900 mb-10 flex items-center gap-3 italic">
            <MessageCircle size={32} className="text-green-600" /> Discussion ({comments.length})
          </h3>
          
          <form onSubmit={postComment} className="relative mb-12">
            <textarea 
              value={commentText} 
              onChange={(e) => setCommentText(e.target.value)} 
              className="w-full p-8 bg-white rounded-3xl outline-none focus:ring-4 focus:ring-green-100 transition h-40 text-gray-700 border border-gray-100 text-lg resize-none shadow-sm" 
              placeholder={isLoggedIn ? "Join the talk..." : "Please login to comment"}
              disabled={!isLoggedIn}
            ></textarea>
            {isLoggedIn && (
              <button type="submit" className="absolute bottom-6 right-6 bg-green-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-gray-900 transition flex items-center gap-2 shadow-lg active:scale-95">Post</button>
            )}
          </form>

          <div className="space-y-6">
            {comments.map((c) => (
              <div key={c.id} className="bg-white p-8 rounded-[2rem] border border-gray-50 shadow-sm transition-transform hover:scale-[1.01]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-10 w-10 rounded-full bg-green-50 flex items-center justify-center font-bold text-green-600"><User size={20} /></div>
                  <div>
                    <h4 className="font-bold text-gray-900">{c.user}</h4>
                    <span className="text-[10px] text-green-500 uppercase font-black">{c.date}</span>
                  </div>
                </div>
                <p className="text-gray-600 text-lg">"{c.text}"</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default BlogDetails;