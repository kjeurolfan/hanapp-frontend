"use client";

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Import useRouter

export default function AccountPage() {
  const router = useRouter(); // Initialize router

  const handleLogout = () => {
    // In a real app, you would clear the user session here
    alert("Logging out...");
    router.push('/login'); // Redirect to Login Page
  };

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
            <Link href="/account" className="text-blue-200 border-b-2 border-white pb-1">Account</Link>
          </div>
          <div className="flex items-center gap-4">
             <Link href="/notifications" className="p-2 hover:bg-blue-800 rounded-full transition">🔔</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-2xl font-bold text-[#1E3A8A] mb-6">My Profile</h1>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-6 mb-8">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-3xl shadow-inner">👨‍💻</div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Allan Paul</h2>
            <p className="text-gray-500">allan.paul@example.com</p>
            <p className="text-sm text-blue-600 font-semibold mt-1">Verified Member</p>
          </div>
          <button className="ml-auto text-sm text-gray-400 hover:text-[#1E3A8A] underline">Edit</button>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <MenuItem icon="👤" title="Personal Information" subtitle="Name, Email, Phone Number" />
          <MenuItem icon="📍" title="Saved Addresses" subtitle="Home, Office" />
          <MenuItem icon="🛡️" title="Login & Security" subtitle="Password, 2FA" />
          <MenuItem icon="💳" title="Payment Methods" subtitle="GCash, Maya, Cards" />
          <MenuItem icon="🔔" title="Notifications" subtitle="Promos, Booking Updates" />
        </div>

        {/* LOGOUT BUTTON*/}
        <button 
          onClick={handleLogout}
          className="w-full mt-8 p-4 rounded-2xl border border-red-100 text-red-600 font-bold hover:bg-red-50 transition"
        >
          Log Out
        </button>
      </main>
    </div>
  );
}

// Reusable component
function MenuItem({ icon, title, subtitle }: { icon: string, title: string, subtitle: string }) {
  return (
    <button className="w-full flex items-center gap-4 p-5 border-b border-gray-100 hover:bg-gray-50 transition text-left last:border-0">
      <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-lg">{icon}</div>
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
      <span className="text-gray-300">→</span>
    </button>
  );
}