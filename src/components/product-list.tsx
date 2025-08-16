// src/components/product-list.tsx
import { Search, SlidersHorizontal, ArrowUpNarrowWide, ArrowDownNarrowWide, Heart } from 'lucide-react';
import React, { useState } from 'react';
import ProductCard, { Product } from './product-card';

// Define the props for the ProductList component
interface ProductListProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: (product: Product) => boolean;
  isMessageVisible: boolean;
  message: string;
  filters: { brand: string, minPrice: number, maxPrice: number };
  onFilterChange: React.Dispatch<React.SetStateAction<{ brand: string, minPrice: number, maxPrice: number }>>;
  sortBy: 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc' | '';
  onSortByChange: React.Dispatch<React.SetStateAction<'price-asc' | 'price-desc' | 'name-asc' | 'name-desc' | ''>>;
}

export default function ProductList({ products, onProductClick, onToggleWishlist, isWishlisted, isMessageVisible, message, filters, onFilterChange, sortBy, onSortByChange }: ProductListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredProductsBySearch = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const uniqueBrands = Array.from(new Set(products.map(p => p.brand)));

  return (
    <main className="container mx-auto px-4 py-12">
      <h2 id="product-list" className="text-4xl font-extrabold text-center mb-10">Koleksi Sepatu Pilihan</h2>
      {isMessageVisible && (
        <div className="fixed top-20 right-4 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 shadow-lg rounded-lg transform transition-transform duration-300 animate-fade-in-right z-[100]" role="alert">
          <p className="font-bold">Berhasil!</p>
          <p>{message}</p>
        </div>
      )}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 space-y-4 md:space-y-0">
        <div className="relative w-full md:w-1/2">
          <input
            type="text"
            placeholder="Cari sepatu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg shadow-sm"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-6 w-6" />
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <select
              value={filters.brand}
              onChange={(e) => onFilterChange({ ...filters, brand: e.target.value })}
              className="appearance-none pr-8 pl-4 py-3 border border-gray-300 rounded-full text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Semua Merek</option>
              {uniqueBrands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
            <SlidersHorizontal className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value as 'price-asc' | 'price-desc' | '')}
              className="appearance-none pr-8 pl-4 py-3 border border-gray-300 rounded-full text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Sortir Berdasarkan</option>
              <option value="price-asc">Harga: Termurah</option>
              <option value="price-desc">Harga: Termahal</option>
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              {sortBy === 'price-asc' ? <ArrowUpNarrowWide className="h-4 w-4" /> : <ArrowDownNarrowWide className="h-4 w-4" />}
            </span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProductsBySearch.length > 0 ? (
          filteredProductsBySearch.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onProductClick={onProductClick}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={isWishlisted(product)}
            />
          ))
        ) : (
          <div className="col-span-full text-center p-10 text-gray-500 text-xl">
            Produk tidak ditemukan.
          </div>
        )}
      </div>
    </main>
  );
}