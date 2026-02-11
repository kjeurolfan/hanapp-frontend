"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function SupportPage() {
  const [message, setMessage] = useState('');

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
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
          <div className="flex items-center gap-4">
             <Link href="/notifications" className="p-2 hover:bg-blue-800 rounded-full transition">🔔</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="p-2 rounded-full hover:bg-gray-200 transition">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 text-[#1E3A8A]">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </Link>
          <h1 className="text-2xl font-bold text-[#1E3A8A]">Customer Support</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
            <button className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center hover:shadow-md transition group">
                <span className="text-4xl mb-3">💬</span>
                <h3 className="font-bold text-gray-900 group-hover:text-[#1E3A8A]">Live Chat</h3>
                <p className="text-xs text-gray-500">Wait time: ~2 mins</p>
            </button>
            <button className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center hover:shadow-md transition group">
                <span className="text-4xl mb-3">📞</span>
                <h3 className="font-bold text-gray-900 group-hover:text-[#1E3A8A]">Call Us</h3>
                <p className="text-xs text-gray-500">(02) 8-7000-HANAPP</p>
            </button>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Send us a message</h2>
            <p className="text-gray-500 text-sm mb-6">Describe your issue and we'll get back to you via email within 24 hours.</p>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                    <select className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>Booking Issue</option>
                        <option>Payment Problem</option>
                        <option>Account Inquiry</option>
                        <option>Other</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                    <textarea 
                        rows={4}
                        className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Tell us more about your concern..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    ></textarea>
                </div>
                <button 
                    className="w-full bg-[#1E3A8A] text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-blue-900 active:scale-95 transition transform"
                    onClick={() => alert('Message sent! Support will contact you shortly.')}
                >
                    Submit Ticket
                </button>
            </div>
        </div>
      </main>
    </div>
  );
}