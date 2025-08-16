// src/components/hero-section.tsx
import React from 'react';

export default function HeroSection() {
  const scrollToProducts = () => {
    document.getElementById('product-list')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative h-[80vh] bg-cover bg-center flex items-center rounded-b-[4rem] shadow-xl overflow-hidden" style={{ backgroundImage: "url('/landing.jpeg')" }}>
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="container mx-auto px-4 z-10 text-white text-center animate-fade-in">
        <h2 className="text-6xl md:text-7xl font-extrabold mb-4 animate-fade-in-down">
          Koleksi Sepatu Terbaru!
        </h2>
        <p className="text-xl md:text-2xl font-light mb-8 max-w-3xl mx-auto animate-fade-in-up">
          Temukan sepatu lari, olahraga, dan gaya hidup terbaik dari merek-merek ternama.
        </p>
        <button
          onClick={scrollToProducts}
          className="bg-indigo-600 text-white font-bold py-4 px-10 rounded-full text-lg shadow-lg hover:bg-indigo-700 transition transform hover:scale-105 duration-300 animate-fade-in-up"
        >
          Lihat Produk
        </button>
      </div>
    </div>
  );
}