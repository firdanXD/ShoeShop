import { Box, Truck } from 'lucide-react';
import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center space-x-4 text-white mb-4">
          <Box className="h-6 w-6" />
          <Truck className="h-6 w-6" />
        </div>
        <p>&copy; 2024 ShoeShop. Hak Cipta Dilindungi.</p>
        <p className="text-sm mt-2">Integrasi Pembayaran Midtrans</p>
      </div>
    </footer>
  );
}