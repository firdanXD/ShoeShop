import { ShoppingCart } from 'lucide-react';
import React from 'react';
import { Product } from './product-card'; // Mengimpor tipe Product

// Define the props for the Navbar component
interface NavbarProps {
  cartLength: number;
  onViewChange: (view: string) => void;
  // Memperbaiki tipe data 'any' menjadi 'Product | null'
  onProductSelect: (product: Product | null) => void;
}

export default function Navbar({ cartLength, onViewChange, onProductSelect }: NavbarProps) {
  return (
    <nav>
      <ul className="flex space-x-6 text-gray-600 font-semibold">
        <li>
          <button
            onClick={() => {
              onViewChange('products');
              onProductSelect(null);
            }}
            className="hover:text-indigo-600 transition duration-300"
          >
            Beranda
          </button>
        </li>
        <li>
          <button
            onClick={() => onViewChange('cart')}
            className="relative hover:text-indigo-600 transition duration-300 flex items-center"
          >
            <ShoppingCart className="h-5 w-5 mr-1" /> Keranjang ({cartLength})
            {cartLength > 0 && (
              <span className="absolute -top-2 -right-3 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full transform scale-75">
                {cartLength}
              </span>
            )}
          </button>
        </li>
      </ul>
    </nav>
  );
}