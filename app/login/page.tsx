"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
   
   
    // BACKEND
    console.log('Logging in with:', formData);
    alert('Login! (BACKEND)');
    
    // Redirect to Home after login (simulation)
    router.push('/'); 
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-sans">
      
      {/* Brand Logo */}
      <div className="flex items-center gap-2 mb-8">
        <span className="text-4xl">📍</span>
        <h1 className="text-3xl font-bold text-[#1E3A8A] tracking-wide">HANAPP</h1>
      </div>

      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back!</h2>
        <p className="text-gray-500 mb-8">Please enter your details to sign in.</p>

        <form onSubmit={handleLogin} className="space-y-5">
          
          {/* Email Input */}
          <div>
            <label className="block text-sm font-semibold text-black-700 mb-2">Email Address</label>
            <input 
              type="email" 
              required

              className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-black focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-semibold text-black-700 mb-2">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"}
                required
                className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-black focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600"
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="flex justify-end">
            <a href="#" className="text-sm font-semibold text-[#1E3A8A] hover:underline">
              Forgot Password?
            </a>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full bg-[#1E3A8A] text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-blue-900 active:scale-95 transition transform"
          >
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div className="my-8 flex items-center gap-4">
          <div className="h-px bg-gray-200 flex-1"></div>
          <span className="text-gray-400 text-sm">OR</span>
          <div className="h-px bg-gray-200 flex-1"></div>
        </div>


        {/* Sign Up Link */}
        <p className="text-center mt-8 text-gray-500">
          Don't have an account?{' '}
          <Link href="/signup" className="text-[#1E3A8A] font-bold hover:underline">
            Sign up now
          </Link>
        </p>

      </div>
    </div>
  );
}