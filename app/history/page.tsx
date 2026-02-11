"use client";

import React from 'react';
import Link from 'next/link';

export default function HistoryPage() {
  const historyItems = [
    { id: 1, service: 'Aircon Cleaning', date: 'Feb 10, 2026', provider: 'Cool Breeze Services', price: '₱ 750.00', status: 'Completed', image: '❄️' },
    { id: 2, service: 'Manicure & Pedicure', date: 'Feb 02, 2026', provider: 'Glamour Nails', price: '₱ 450.00', status: 'Completed', image: '💅' },
    { id: 3, service: 'Plumbing Repair', date: 'Jan 15, 2026', provider: 'Mario Plumbing', price: '₱ 1,200.00', status: 'Cancelled', image: '🔧' },
  ];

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
            <Link href="/history" className="text-blue-200 border-b-2 border-white pb-1">History</Link>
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
          <h1 className="text-2xl font-bold text-[#1E3A8A]">Booking History</h1>
        </div>

        <div className="space-y-4">
          {historyItems.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl">{item.image}</div>
                <div>
                  <h3 className="font-bold text-gray-900">{item.service}</h3>
                  <p className="text-sm text-gray-500">{item.provider} • {item.date}</p>
                  <p className="font-semibold text-[#1E3A8A] mt-1">{item.price}</p>
                </div>
              </div>
              <div className={`px-4 py-1 rounded-full text-xs font-bold ${item.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {item.status}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}