"use client";

import React from 'react';
import Link from 'next/link';

export default function Home() {
  
  // mga placeholder images
  const services = [
    { name: 'Nails', image: '/placeholder.png' },
    { name: 'Hair', image: '/placeholder.png' },
    { name: 'Electrician', image: '/placeholder.png' },
    { name: 'Plumber', image: '/placeholder.png' },
    { name: 'Glam Artist', image: '/placeholder.png' },
    { name: 'Massage', image: '/placeholder.png' },
    { name: 'Cleaner', image: '/placeholder.png' },
    { name: 'Repair', image: '/placeholder.png' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* 1. TOP NAVIGATION */}
      <nav className="bg-[#1E3A8A] text-white px-6 py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📍</span>
            <div className="text-2xl font-bold tracking-wide">HANAPP</div>
          </div>

          <div className="hidden md:flex gap-8 text-sm font-medium">
            <Link href="/" className="text-blue-200 border-b-2 border-white pb-1">Home</Link>
            <Link href="/history" className="hover:text-blue-200 border-b-2 border-transparent hover:border-white pb-1 transition">History</Link>
            <Link href="/payment" className="hover:text-blue-200 border-b-2 border-transparent hover:border-white pb-1 transition">Payment</Link>
            <Link href="/account" className="hover:text-blue-200 border-b-2 border-transparent hover:border-white pb-1 transition">Account</Link>
          </div>

          {/* Bell Icon */}
          <div className="flex items-center gap-4">
             <Link href="/notifications" className="p-2 hover:bg-blue-800 rounded-full transition">
                🔔
             </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* 2. WELCOME SECTION */}
        <div className="relative bg-white p-8 rounded-3xl shadow-sm mb-10 border border-gray-100">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Welcome!
          </h1>
          <p className="text-gray-500 mt-2 text-lg">Ready to book today?</p>
        </div>

        {/* 3. SERVICES GRID */}
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-6 text-gray-800">Services</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {services.map((service, index) => (
              <button key={index} className="flex flex-col items-center justify-center p-4 bg-indigo-50 hover:bg-indigo-100 hover:scale-105 rounded-2xl transition-all cursor-pointer h-36">
                <div className="w-16 h-16 mb-3 relative">
                  <img src={service.image} alt={service.name} className="w-full h-full object-cover rounded-md mix-blend-multiply"/>
                </div>
                <span className="text-sm font-semibold text-gray-700">{service.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 4. BALANCE & SUPPORT */}
        <section className="grid md:grid-cols-2 gap-6 mb-12">
           <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-center">
              <h3 className="text-gray-500 font-medium mb-1">Total Balance</h3>
              <p className="text-4xl font-bold text-gray-900">₱ 0.00</p>
           </div>
           
           <Link href="/support" className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between group hover:border-blue-200 transition">
              <div className="text-left">
                <h3 className="font-bold text-xl text-gray-900 group-hover:text-blue-600 transition">Contact Support</h3>
                <p className="text-gray-500 text-sm">We are here to help</p>
              </div>
              <span className="text-2xl text-gray-300 group-hover:text-blue-600 transition">→</span>
           </Link>
        </section>

        {/* 5. PROMO BANNER */}
        <section className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl p-10 text-white relative overflow-hidden shadow-lg">
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
             <div className="max-w-xl">
               <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">Sulit ang Serbisyo, <br/>Sulit ang Presyo!</h2>
               <p className="text-indigo-100 mb-6 text-lg">Get the best deals for your home needs today.</p>
               <button className="bg-white text-indigo-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition shadow-md">Book Now</button>
             </div>
             <div className="text-9xl opacity-20 rotate-12">🏷️</div>
           </div>
           <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        </section>  
      </main>
    </div>

  );
}