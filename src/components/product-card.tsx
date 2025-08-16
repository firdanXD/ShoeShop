// src/components/product-card.tsx
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import React, { useState } from 'react';

// Define and export the product type
export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  images: string[];
  description: string;
  sizes: number[];
  colors: string[];
}

// Define the props for the ProductCard component
interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
  onToggleWishlist: (product: Product) => void; // Prop baru
  isWishlisted: boolean; // Prop baru
}

export default function ProductCard({ product, onProductClick, onToggleWishlist, isWishlisted }: ProductCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % product.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + product.images.length) % product.images.length);
  };

  return (
    <div
      onClick={() => onProductClick(product)}
      className="bg-white rounded-3xl shadow-xl transition-shadow duration-300 overflow-hidden transform hover:scale-105 cursor-pointer relative"
    >
      <div className="relative">
        <img key={currentImageIndex} src={product.images[currentImageIndex]} alt={product.name} className="w-full h-52 object-cover object-center animate-fade-in-img" />
        {product.images.length > 1 && (
          <>
            <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 p-1 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75 transition-opacity duration-300">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75 transition-opacity duration-300">
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }}
        className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg transition-colors duration-300"
      >
        <Heart className={`h-6 w-6 ${isWishlisted ? 'text-pink-600 fill-current' : 'text-gray-400'}`} />
      </button>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-500 font-medium">{product.brand}</p>
        <p className="text-2xl font-extrabold text-indigo-600 mt-3">
          Rp{product.price.toLocaleString('id-ID')}
        </p>
      </div>
    </div>
  );
}