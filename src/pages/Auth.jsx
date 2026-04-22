import React, { useState } from 'react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="max-w-sm w-full bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center">
        <h2 className="text-2xl font-bold mb-2">{isLogin ? 'Welcome Back' : 'Join EcoBlog'}</h2>
        <p className="text-gray-400 text-sm mb-8">Enter your details to continue</p>
        
        <form className="space-y-4" onSubmit={(e)=>e.preventDefault()}>
          {!isLogin && <input type="text" placeholder="Full Name" className="w-full p-4 bg-gray-50 rounded-xl outline-none" />}
          <input type="email" placeholder="Email" className="w-full p-4 bg-gray-50 rounded-xl outline-none" />
          <input type="password" placeholder="Password" className="w-full p-4 bg-gray-50 rounded-xl outline-none" />
          <button className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-gray-900 transition mt-4">
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>
        
        <p className="mt-6 text-sm text-gray-500">
          {isLogin ? "New here?" : "Already a member?"}
          <button onClick={()=>setIsLogin(!isLogin)} className="ml-1 text-green-600 font-bold hover:underline">
            {isLogin ? 'Create Account' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;