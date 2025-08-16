// src/components/admin-dashboard-page.tsx
import { ArrowLeft, Box, ShoppingBag, Users, Gem } from 'lucide-react';
import React from 'react';

interface AdminDashboardPageProps {
  onViewChange: (view: string) => void;
}

export default function AdminDashboardPage({ onViewChange }: AdminDashboardPageProps) {
  return (
    <main className="container mx-auto px-4 py-12">
      <button onClick={() => onViewChange('products')} className="flex items-center text-indigo-600 font-semibold mb-8 hover:underline">
        <ArrowLeft className="h-5 w-5 mr-2" /> Kembali ke Toko
      </button>
      <h2 className="text-4xl font-extrabold text-center mb-10">Admin Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Panel Manajemen Produk */}
        <div className="bg-white rounded-3xl shadow-xl p-6 transition-transform hover:scale-105 duration-300">
          <div className="flex items-center space-x-4 mb-4">
            <Box className="h-10 w-10 text-indigo-600" />
            <h3 className="text-2xl font-bold">Manajemen Produk</h3>
          </div>
          <p className="text-gray-600 mb-4">Kelola daftar produk, termasuk menambah, mengedit, dan menghapus produk.</p>
          <button
            onClick={() => onViewChange('admin-products')}
            className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 hover:bg-indigo-700"
          >
            Kelola Produk
          </button>
        </div>

        {/* Panel Manajemen Pesanan */}
        <div className="bg-white rounded-3xl shadow-xl p-6 transition-transform hover:scale-105 duration-300">
          <div className="flex items-center space-x-4 mb-4">
            <ShoppingBag className="h-10 w-10 text-blue-600" />
            <h3 className="text-2xl font-bold">Manajemen Pesanan</h3>
          </div>
          <p className="text-gray-600 mb-4">Tinjau dan kelola semua pesanan yang masuk dari pelanggan.</p>
          <button
            onClick={() => onViewChange('admin-orders')}
            className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 hover:bg-blue-700"
          >
            Kelola Pesanan
          </button>
        </div>

        {/* Panel Pengelolaan Pengguna */}
        <div className="bg-white rounded-3xl shadow-xl p-6 transition-transform hover:scale-105 duration-300">
          <div className="flex items-center space-x-4 mb-4">
            <Users className="h-10 w-10 text-green-600" />
            <h3 className="text-2xl font-bold">Pengelolaan Pengguna</h3>
          </div>
          <p className="text-gray-600 mb-4">Lihat daftar pengguna dan kelola peran atau informasi mereka.</p>
          <button
            onClick={() => onViewChange('admin-users')}
            className="w-full bg-green-600 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 hover:bg-green-700"
          >
            Kelola Pengguna
          </button>
        </div>
      </div>
    </main>
  );
}
