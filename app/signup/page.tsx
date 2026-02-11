"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  
  // confirmPassword
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    
    console.log('Signing up with:', formData);
    alert('Account created! (BACKEND)');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-sans relative">
    

      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Create Account</h2>
        <p className="text-gray-500 mb-8">Join HANAPP for all your home services.</p>

        <form onSubmit={handleSignup} className="space-y-5">
          
          {/* 1. Full Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
            <input 
              type="text" 
              required
            
              className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-black focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          {/* 2. Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
            <input 
              type="email" 
              required
           
              className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-black focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          {/* 3. Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"}
                required
              
                className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-black focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Create a password"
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

          {/* 4. CONFIRM PASSWORD */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
            <input 
              type="password" 
              required
              
              className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-black focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="Repeat password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-[#1E3A8A] text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-blue-900 active:scale-95 transition transform"
          >
            Create Account
          </button>
        </form>

        <p className="text-center mt-8 text-gray-500">
          Already have an account?{' '}
          <Link href="/login" className="text-[#1E3A8A] font-bold hover:underline">
            Log in
          </Link>
        </p>

      </div>
    </div>
  );
}