import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Image, Save, ArrowLeft, Bold, Italic, List, User } from 'lucide-react';

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const editorRef = useRef(null);
  
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("Lifestyle");
  const [image, setImage] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // 1. SECURITY CHECK: Sirf Admin hi is page par aa sakta hai
    const userRole = localStorage.getItem("role");
    if (userRole !== "admin") {
      alert("Unauthorized! Only admins can access this page.");
      navigate("/");
      return;
    }

    // 2. DATA LOAD: Purani post ka data nikalna
    const savedPosts = JSON.parse(localStorage.getItem('all_eco_posts')) || [];
    const postToEdit = savedPosts.find(p => p.id === parseInt(id));
    
    if (postToEdit) {
      setTitle(postToEdit.title);
      setAuthor(postToEdit.author);
      setCategory(postToEdit.category);
      setImage(postToEdit.image);
      
      // Content ko editor mein dalne ke liye thoda sa wait (timeout) zaroori hai
      setTimeout(() => {
        if(editorRef.current) {
            editorRef.current.innerHTML = postToEdit.content || postToEdit.excerpt;
        }
      }, 100);
      setIsLoaded(true);
    } else {
      alert("Post not found!");
      navigate("/");
    }
  }, [id, navigate]);

  // Rich Text Commands
  const execCommand = (e, command) => {
    e.preventDefault();
    editorRef.current.focus();
    document.execCommand(command, false, null);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const content = editorRef.current.innerHTML;

    const savedPosts = JSON.parse(localStorage.getItem('all_eco_posts')) || [];
    const updatedPosts = savedPosts.map(post => {
      if (post.id === parseInt(id)) {
        return {
          ...post,
          title,
          author,
          category,
          image,
          content,
          excerpt: editorRef.current.innerText.substring(0, 150) + "..."
        };
      }
      return post;
    });

    localStorage.setItem('all_eco_posts', JSON.stringify(updatedPosts));
    navigate(`/blog/${id}`); // Update ke baad wapas blog page par
  };

  if (!isLoaded) return <div className="text-center py-20 font-bold text-gray-400">Loading Data...</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* CSS for Bullets Visibility */}
      <style>{`
        .rich-editor ul { list-style-type: disc !important; padding-left: 40px !important; margin: 15px 0 !important; }
        .rich-editor li { display: list-item !important; margin-bottom: 5px !important; }
      `}</style>

      <Link to={`/blog/${id}`} className="inline-flex items-center gap-2 text-gray-400 font-bold text-sm mb-8 hover:text-green-600 transition">
        <ArrowLeft size={18} /> Cancel & Go Back
      </Link>

      <h1 className="text-5xl font-black text-gray-900 mb-10 tracking-tight flex items-center gap-4">
        Edit Story <span className="text-sm bg-amber-100 text-amber-600 px-3 py-1 rounded-lg">Admin Only</span>
      </h1>
      
      <form onSubmit={handleUpdate} className="space-y-8">
        <input required type="text" className="w-full text-4xl font-bold border-b-2 border-gray-100 outline-none focus:border-green-500 pb-4 bg-transparent transition-all"
          value={title} onChange={(e) => setTitle(e.target.value)} />

        <div className="flex flex-wrap gap-4 items-center">
          <div className="relative flex-grow md:flex-grow-0">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input required type="text" className="pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl font-bold text-gray-600 outline-none w-full md:w-64 shadow-sm"
              value={author} onChange={(e) => setAuthor(e.target.value)} />
          </div>

          <select className="bg-white border border-gray-200 px-6 py-3 rounded-2xl font-bold text-gray-600 outline-none shadow-sm cursor-pointer" 
            value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Architecture</option><option>Lifestyle</option><option>Nature</option><option>Technology</option>
          </select>

          <label className="flex items-center gap-3 bg-white border border-gray-200 px-6 py-3 rounded-2xl font-bold text-gray-600 cursor-pointer hover:text-green-600 transition shadow-sm font-bold">
            <Image size={20} /> Change Image
            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          </label>
        </div>

        {/* Editor Wrapper */}
        <div className="bg-white rounded-[2.5rem] border border-gray-200 shadow-sm overflow-hidden focus-within:ring-4 focus-within:ring-green-50 transition-all">
          <div className="flex gap-2 p-4 border-b border-gray-100 bg-gray-50/50">
            <button type="button" onMouseDown={(e) => execCommand(e, 'bold')} className="p-3 hover:bg-white rounded-xl transition border border-transparent hover:border-gray-200"><Bold size={20}/></button>
            <button type="button" onMouseDown={(e) => execCommand(e, 'italic')} className="p-3 hover:bg-white rounded-xl transition border border-transparent hover:border-gray-200"><Italic size={20}/></button>
            <button type="button" onMouseDown={(e) => execCommand(e, 'insertUnorderedList')} className="p-3 hover:bg-white rounded-xl transition border border-transparent hover:border-gray-200"><List size={20}/></button>
          </div>
          <div ref={editorRef} contentEditable="true" className="rich-editor p-8 min-h-[350px] outline-none text-xl text-gray-700 leading-relaxed"></div>
        </div>

        <button type="submit" className="w-full md:w-auto bg-green-600 text-white px-16 py-5 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 hover:bg-gray-900 transition-all shadow-2xl active:scale-95">
          Update Post <Save size={24} />
        </button>
      </form>
    </div>
  );
};

export default EditPost;