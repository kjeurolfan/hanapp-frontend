"use client";

import React from 'react';
import Link from 'next/link';

export default function NotificationsPage() {
  
  // Mock Notification Data
  const notifications = [
    { id: 1, title: 'Booking Confirmed', message: 'Your "Aircon Cleaning" with Cool Breeze Services is set for tomorrow at 2:00 PM.', time: '10 mins ago', type: 'booking', read: false },
    { id: 2, title: 'Payment Successful', message: 'You successfully paid ₱ 750.00 via GCash.', time: '1 hour ago', type: 'payment', read: false },
    { id: 3, title: 'New Promo Alert! 🎉', message: 'Get 20% off on all Massage services this weekend only!', time: '1 day ago', type: 'promo', read: true },
    { id: 4, title: 'Booking Cancelled', message: 'Your booking for Plumbing Repair was cancelled as requested.', time: '2 days ago', type: 'alert', read: true },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* 1. TOP NAVIGATION */}
      <nav className="bg-[#1E3A8A] text-white px-6 py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Link href="/" className="text-2xl cursor-pointer">📍</Link>
            <Link href="/" className="text-2xl font-bold tracking-wide">HANAPP</Link>
          </div>
          
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <Link href="/" className="hover:text-blue-200 border-b-2 border-transparent hover:border-white pb-1 transition">Home</Link>
            <Link href="/history" className="hover:text-blue-200 border-b-2 border-transparent hover:border-white pb-1 transition">History</Link>
            <Link href="/payment" className="hover:text-blue-200 border-b-2 border-transparent hover:border-white pb-1 transition">Payment</Link>
            <Link href="/account" className="hover:text-blue-200 border-b-2 border-transparent hover:border-white pb-1 transition">Account</Link>
          </div>

          {/* Bell Icon */}
          <div className="flex items-center gap-4">
             <Link href="/notifications" className="p-2 bg-blue-800 rounded-full transition text-white ring-2 ring-blue-400">
                🔔
             </Link>
          </div>
        </div>
      </nav>

      {/* 2. MAIN CONTENT */}
      <main className="max-w-2xl mx-auto px-6 py-12">
        
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="p-2 rounded-full hover:bg-gray-200 transition">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 text-[#1E3A8A]">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </Link>
          <h1 className="text-2xl font-bold text-[#1E3A8A]">Notifications</h1>
        </div>

        {/* Notification List */}
        <div className="space-y-3">
          {notifications.map((item) => (
            <div 
              key={item.id} 
              className={`p-5 rounded-2xl border flex gap-4 transition hover:shadow-md ${
                item.read ? 'bg-white border-gray-100' : 'bg-blue-50 border-blue-100'
              }`}
            >
              {/* Icon based on type */}
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shrink-0 ${
                 item.type === 'booking' ? 'bg-green-100 text-green-600' :
                 item.type === 'payment' ? 'bg-indigo-100 text-indigo-600' :
                 item.type === 'alert' ? 'bg-red-100 text-red-600' :
                 'bg-yellow-100 text-yellow-600'
              }`}>
                {item.type === 'booking' && '📅'}
                {item.type === 'payment' && '💳'}
                {item.type === 'promo' && '🎁'}
                {item.type === 'alert' && '⚠️'}
              </div>

              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className={`text-sm font-bold ${item.read ? 'text-gray-800' : 'text-[#1E3A8A]'}`}>
                    {item.title}
                  </h3>
                  <span className="text-xs text-gray-400 whitespace-nowrap ml-2">{item.time}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{item.message}</p>
              </div>
              
              {/* Blue dot for unread */}
              {!item.read && <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>}
            </div>
          ))}
        </div>
        
        {/* Mark all as read button */}
        <div className="mt-8 text-center">
            <button className="text-sm text-gray-500 hover:text-[#1E3A8A] underline">
                Mark all as read
            </button>
        </div>

      </main>
    </div>
  );
}