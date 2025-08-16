// src/components/product-details-page.tsx
import { ArrowLeft, ShoppingCart, ChevronLeft, ChevronRight, CheckCircle, Heart } from 'lucide-react';
import React, { useState } from 'react';
import { Product } from './product-card';

interface ProductDetailsPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, size: number | null, color: string | null) => void;
  onToggleWishlist: (product: Product) => void; // Prop baru
  isWishlisted: boolean; // Prop baru
}

export default function ProductDetailsPage({ product, onBack, onAddToCart, onToggleWishlist, isWishlisted }: ProductDetailsPageProps) {
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const isAddToCartDisabled = !selectedSize || !selectedColor;

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + product.images.length) % product.images.length);
  };

  return (
    <main className="container mx-auto px-4 py-12">
      <button onClick={onBack} className="flex items-center text-indigo-600 font-semibold mb-8 hover:underline">
        <ArrowLeft className="h-5 w-5 mr-2" /> Kembali ke Produk
      </button>
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden md:flex">
        <div className="md:w-1/2 relative">
          <img key={currentImageIndex} src={product.images[currentImageIndex]} alt={product.name} className="w-full h-full object-cover animate-fade-in-img" />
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
        <div className="md:w-1/2 p-10 lg:p-16 flex flex-col justify-center">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-4xl font-extrabold text-gray-800 mb-2">{product.name}</h2>
              <p className="text-xl text-gray-500 font-medium mb-4">{product.brand}</p>
            </div>
            <button onClick={() => onToggleWishlist(product)} className="p-2">
              <Heart className={`h-8 w-8 transition-colors duration-300 ${isWishlisted ? 'text-pink-600 fill-current' : 'text-gray-400 hover:text-pink-600'}`} />
            </button>
          </div>
          <p className="text-5xl font-extrabold text-indigo-600 mb-6">
            Rp{product.price.toLocaleString('id-ID')}
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>
          
          <div className="mb-8">
            <h4 className="text-lg font-bold text-gray-800 mb-2">Ukuran</h4>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`
                    w-12 h-12 rounded-full border-2 text-lg font-bold transition duration-300
                    ${selectedSize === size
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                    }
                  `}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-lg font-bold text-gray-800 mb-2">Warna</h4>
            <div className="flex flex-wrap gap-2">
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`
                    w-10 h-10 rounded-full border-2 transition duration-300 relative flex items-center justify-center
                    ${selectedColor === color
                      ? 'border-indigo-600 ring-2 ring-offset-2 ring-indigo-600'
                      : 'border-gray-300'
                    }
                  `}
                  style={{ backgroundColor: color }}
                >
                  {selectedColor === color && (
                    <CheckCircle className="h-6 w-6 text-white" />
                  )}
                </button>
              ))}
            </div>
          </div>
          
          <button
            onClick={() => onAddToCart(product, selectedSize, selectedColor)}
            disabled={isAddToCartDisabled}
            className="w-full bg-indigo-600 text-white font-bold py-4 rounded-full text-lg shadow-lg hover:bg-indigo-700 transition transform hover:scale-105 duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <ShoppingCart className="h-5 w-5" />
            <span>Tambah ke Keranjang</span>
          </button>
        </div>
      </div>
    </main>
  );
}