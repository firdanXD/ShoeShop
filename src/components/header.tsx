// src/components/header.tsx
import { Zap, ShoppingCart, LogOut, User, Heart, Package, Gem } from 'lucide-react';
import React from 'react';

// Define the props for the Header component
interface HeaderProps {
  cartLength: number;
  onViewChange: (view: string) => void;
  isLoggedIn: boolean;
  isAdmin: boolean;
  onLogout: () => void;
  onOpenAuthModal: () => void;
  wishlistLength: number;
}

export default function Header({
  cartLength,
  onViewChange,
  isLoggedIn,
  isAdmin,
  onLogout,
  onOpenAuthModal,
  wishlistLength,
}: HeaderProps) {
  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 py-4 flex flex-wrap justify-between items-center gap-4">
        {/* Logo and Brand Name */}
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onViewChange('products')}>
          <Zap className="text-indigo-600 h-8 w-8 transition-transform transform hover:scale-110" />
          <h1 className="text-3xl font-extrabold text-gray-800">
            <span className="text-indigo-600">Shoe</span>Shop
          </h1>
        </div>

        {/* Navigation and Action Buttons */}
        <nav className="flex-1 flex justify-end">
          <ul className="flex items-center space-x-6 text-gray-600 font-semibold">
            <li>
              <button
                onClick={() => onViewChange('products')}
                className="group relative flex items-center p-2 rounded-full hover:bg-gray-100 transition duration-300"
              >
                <span className="group-hover:text-indigo-600 transition duration-300">Beranda</span>
              </button>
            </li>
            {isAdmin && (
              <li>
                <button
                  onClick={() => onViewChange('admin')}
                  className="group relative flex items-center p-2 rounded-full hover:bg-gray-100 transition duration-300"
                >
                  <Gem className="h-5 w-5 mr-1 text-gray-500 group-hover:text-indigo-600 transition duration-300" /> 
                  <span className="group-hover:text-indigo-600 transition duration-300">Admin</span>
                </button>
              </li>
            )}
            <li>
              <button
                onClick={() => onViewChange('wishlist')}
                className="group relative flex items-center p-2 rounded-full hover:bg-gray-100 transition duration-300"
              >
                <Heart className="h-5 w-5 mr-1 text-gray-500 group-hover:text-pink-600 transition duration-300" />
                <span className="group-hover:text-pink-600 transition duration-300">Wishlist</span>
                {wishlistLength > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-pink-600 rounded-full transform scale-75 group-hover:scale-90 transition-transform duration-300">
                    {wishlistLength}
                  </span>
                )}
              </button>
            </li>
            <li>
              <button
                onClick={() => onViewChange('cart')}
                className="group relative flex items-center p-2 rounded-full hover:bg-gray-100 transition duration-300"
              >
                <ShoppingCart className="h-5 w-5 mr-1 text-gray-500 group-hover:text-indigo-600 transition duration-300" />
                <span className="group-hover:text-indigo-600 transition duration-300">Keranjang</span>
                {cartLength > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full transform scale-75 group-hover:scale-90 transition-transform duration-300">
                    {cartLength}
                  </span>
                )}
              </button>
            </li>
            {!isLoggedIn ? (
              <li>
                <button
                  onClick={onOpenAuthModal}
                  className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:bg-indigo-700 transition transform hover:-translate-y-1 duration-300"
                >
                  Masuk / Daftar
                </button>
              </li>
            ) : (
              <>
                <li>
                  <button onClick={() => onViewChange('orders')} className="group relative flex items-center p-2 rounded-full hover:bg-gray-100 transition duration-300">
                    <Package className="h-5 w-5 mr-1 text-gray-500 group-hover:text-indigo-600 transition duration-300" />
                    <span className="group-hover:text-indigo-600 transition duration-300">Pesanan</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => onViewChange('profile')} className="group relative flex items-center p-2 rounded-full hover:bg-gray-100 transition duration-300">
                    <User className="h-5 w-5 mr-1 text-gray-500 group-hover:text-indigo-600 transition duration-300" />
                    <span className="group-hover:text-indigo-600 transition duration-300">Akun</span>
                  </button>
                </li>
                <li>
                  <button onClick={onLogout} className="flex items-center text-red-500 font-bold py-2 px-6 rounded-full border border-red-500 hover:bg-red-500 hover:text-white transition-colors duration-300">
                    <LogOut className="h-5 w-5 mr-1" /> Keluar
                  </button>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}