// src/components/wishlist-page.tsx
import { ArrowLeft, Heart } from 'lucide-react';
import React from 'react';
import ProductCard, { Product } from './product-card';

interface WishlistPageProps {
  wishlist: Product[];
  onProductClick: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onViewChange: (view: string) => void;
}

export default function WishlistPage({ wishlist, onProductClick, onToggleWishlist, onViewChange }: WishlistPageProps) {
  return (
    <main className="container mx-auto px-4 py-12">
      <button onClick={() => onViewChange('products')} className="flex items-center text-indigo-600 font-semibold mb-8 hover:underline transition-colors duration-300">
        <ArrowLeft className="h-5 w-5 mr-2" /> Kembali ke Produk
      </button>
      <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-900 flex items-center justify-center">
        <Heart className="h-10 w-10 text-pink-600 mr-4" /> Daftar Keinginan Anda
      </h2>
      {wishlist.length === 0 ? (
        <div className="text-center bg-white p-12 rounded-3xl shadow-xl">
          <p className="text-gray-500 text-lg">Daftar keinginan Anda kosong.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishlist.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onProductClick={onProductClick}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={true} // Selalu true di halaman ini
            />
          ))}
        </div>
      )}
    </main>
  );
}
