"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function PaymentPage() {
  const [selected, setSelected] = useState('gcash');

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
            <Link href="/payment" className="text-blue-200 border-b-2 border-white pb-1">Payment</Link>
            <Link href="/account" className="hover:text-blue-200 border-b-2 border-transparent hover:border-white pb-1 transition">Account</Link>
          </div>
          <div className="flex items-center gap-4">
             <Link href="/notifications" className="p-2 hover:bg-blue-800 rounded-full transition">🔔</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-lg mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="p-2 rounded-full hover:bg-gray-200 transition">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 text-[#1E3A8A]">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </Link>
          <h1 className="text-2xl font-bold text-[#1E3A8A]">Payment Methods</h1>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div onClick={() => setSelected('gcash')} className={`flex items-center justify-between p-6 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition ${selected === 'gcash' ? 'bg-blue-50' : ''}`}>
            <div className="flex items-center gap-4">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selected === 'gcash' ? 'border-[#1E3A8A]' : 'border-gray-300'}`}>
                {selected === 'gcash' && <div className="w-3 h-3 bg-[#1E3A8A] rounded-full"></div>}
              </div>
              <span className="font-semibold text-gray-800 text-lg">GCash</span>
            </div>
            <div className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded">GCash</div>
          </div>

          <div onClick={() => setSelected('maya')} className={`flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 transition ${selected === 'maya' ? 'bg-blue-50' : ''}`}>
             <div className="flex items-center gap-4">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selected === 'maya' ? 'border-[#1E3A8A]' : 'border-gray-300'}`}>
                {selected === 'maya' && <div className="w-3 h-3 bg-[#1E3A8A] rounded-full"></div>}
              </div>
              <span className="font-semibold text-gray-800 text-lg">PayMaya</span>
            </div>
            <div className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded">maya</div>
          </div>
        </div>

        <button className="w-full mt-10 bg-[#1E3A8A] text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-blue-900 active:scale-95 transition transform" onClick={() => alert(`Confirmed payment method: ${selected.toUpperCase()}`)}>
          Confirm
        </button>
      </main>
    </div>
  );
}