// src/components/profile-page.tsx
import { ArrowLeft, User, Package, Heart } from 'lucide-react';
import React from 'react';

interface ProfilePageProps {
  onViewChange: (view: string) => void;
  userEmail: string;
  userName: string;
}

export default function ProfilePage({ onViewChange, userEmail, userName }: ProfilePageProps) {
  return (
    <main className="container mx-auto px-4 py-12">
      <button onClick={() => onViewChange('products')} className="flex items-center text-indigo-600 font-semibold mb-8 hover:underline transition-colors duration-300">
        <ArrowLeft className="h-5 w-5 mr-2" /> Kembali ke Beranda
      </button>
      <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-900">Profil Pengguna</h2>
      <div className="bg-white rounded-3xl shadow-xl p-8 max-w-xl mx-auto text-center animate-fade-in-down">
        <div className="flex justify-center mb-4">
          <div className="bg-gray-200 rounded-full p-6">
            <User className="h-24 w-24 text-gray-600" />
          </div>
        </div>
        <p className="text-2xl font-bold mb-2 text-gray-800">Selamat Datang, {userName}!</p>
        <p className="text-gray-500 mb-6 font-medium">{userEmail}</p>
        
        <div className="space-y-4 mt-8">
          <button
            onClick={() => onViewChange('orders')}
            className="w-full flex items-center justify-center space-x-2 bg-indigo-50 text-indigo-600 font-semibold py-4 px-6 rounded-full transition-colors duration-300 hover:bg-indigo-100 hover:shadow-md"
          >
            <Package className="h-5 w-5" />
            <span>Riwayat Pesanan</span>
          </button>
          <button
            onClick={() => onViewChange('wishlist')}
            className="w-full flex items-center justify-center space-x-2 bg-pink-50 text-pink-600 font-semibold py-4 px-6 rounded-full transition-colors duration-300 hover:bg-pink-100 hover:shadow-md"
          >
            <Heart className="h-5 w-5" />
            <span>Wishlist</span>
          </button>
        </div>
      </div>
    </main>
  );
}
