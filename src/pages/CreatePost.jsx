import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Image, Send, ArrowLeft, Bold, Italic, List, User } from 'lucide-react';

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("Lifestyle");
  const [image, setImage] = useState(""); 
  const editorRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) navigate("/login");
  }, [navigate]);

  // FIX: This function handles formatting and ensures bullets show up
  const execCommand = (e, command) => {
    e.preventDefault();
    e.stopPropagation();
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const content = editorRef.current.innerHTML;

    if (!content || content === "<br>" || content === "") {
      alert("Please write some content!");
      return;
    }

    const newPost = {
      id: Date.now(),
      title,
      category,
      author: author || "Admin",
      excerpt: editorRef.current.innerText.substring(0, 150) + "...",
      content,
      image: image || "https://images.unsplash.com/photo-1501854140801-50d01698950b",
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    };

    const existingPosts = JSON.parse(localStorage.getItem('all_eco_posts')) || [];
    localStorage.setItem('all_eco_posts', JSON.stringify([newPost, ...existingPosts]));
    navigate("/");
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
        {/* IN-LINE CSS: This forces the bullets to be visible regardless of Tailwind settings */}
        <style>{`
            .rich-editor ul { 
                list-style-type: disc !important; 
                padding-left: 40px !important; 
                margin: 15px 0 !important;
            }
            .rich-editor li { 
                display: list-item !important; 
                margin-bottom: 5px !important;
            }
            .rich-editor:empty:before {
                content: attr(placeholder);
                color: #cbd5e1;
            }
        `}</style>

      <Link to="/" className="inline-flex items-center gap-2 text-gray-400 font-bold text-sm mb-8 hover:text-green-600 transition">
        <ArrowLeft size={18} /> Back to Home
      </Link>

      <h1 className="text-5xl font-black text-gray-900 mb-10 tracking-tight">Create New Story</h1>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <input required type="text" placeholder="Enter title..." 
          className="w-full text-4xl font-bold border-b-2 border-gray-100 outline-none focus:border-green-500 pb-4 bg-transparent"
          value={title} onChange={(e) => setTitle(e.target.value)} 
        />

        <div className="flex flex-wrap gap-4 items-center">
          <div className="relative flex-grow md:flex-grow-0">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input required type="text" placeholder="Author Name" 
              className="pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl font-bold text-gray-600 outline-none w-full md:w-64"
              value={author} onChange={(e) => setAuthor(e.target.value)}
            />
          </div>

          <select className="bg-white border border-gray-200 px-6 py-3 rounded-2xl font-bold text-gray-600 outline-none" 
            value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Architecture</option>
            <option>Lifestyle</option>
            <option>Nature</option>
            <option>Technology</option>
          </select>

          <label className="flex items-center gap-3 bg-white border border-gray-200 px-6 py-3 rounded-2xl font-bold text-gray-600 cursor-pointer hover:text-green-600 transition">
            <Image size={20} /> 
            {image ? "Image Selected ✅" : "Upload Image"}
            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          </label>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-gray-200 shadow-sm overflow-hidden">
          {/* TOOLBAR */}
          <div className="flex gap-2 p-4 border-b border-gray-100 bg-gray-50">
            <button type="button" onMouseDown={(e) => execCommand(e, 'bold')} className="p-3 hover:bg-white rounded-xl border border-transparent hover:border-gray-200 shadow-sm"><Bold size={20}/></button>
            <button type="button" onMouseDown={(e) => execCommand(e, 'italic')} className="p-3 hover:bg-white rounded-xl border border-transparent hover:border-gray-200 shadow-sm"><Italic size={20}/></button>
            <button type="button" onMouseDown={(e) => execCommand(e, 'insertUnorderedList')} className="p-3 hover:bg-white rounded-xl border border-transparent hover:border-gray-200 shadow-sm"><List size={20}/></button>
          </div>
          
          {/* EDITABLE AREA */}
          <div 
            ref={editorRef}
            contentEditable="true"
            placeholder="Write your story here..."
            className="rich-editor p-8 min-h-[350px] outline-none text-xl text-gray-700 leading-relaxed"
          ></div>
        </div>

        <button type="submit" className="w-full md:w-auto bg-gray-900 text-white px-16 py-5 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 hover:bg-green-600 transition-all shadow-xl active:scale-95">
          Publish Story <Send size={24} />
        </button>
      </form>
    </div>
  );
};

export default CreatePost;