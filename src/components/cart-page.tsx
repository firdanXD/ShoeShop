import { ArrowLeft, CreditCard, Minus, Plus, Truck, X } from 'lucide-react';
import React from 'react';
import { Product } from './product-card';

// Define the cart item and props for the CartPage component
interface CartItem extends Product {
  size: number | null;
  color: string | null;
  quantity: number;
}

interface CartPageProps {
  cart: CartItem[];
  isLoading: boolean;
  isMessageVisible: boolean;
  message: string;
  onViewChange: (view: string) => void;
  onCheckout: () => void;
  onRemoveFromCart: (id: string, size: number | null, color: string | null) => void;
  onUpdateQuantity: (id: string, size: number | null, color: string | null, change: number) => void;
}

export default function CartPage({
  cart,
  isLoading,
  isMessageVisible,
  message,
  onViewChange,
  onCheckout,
  onRemoveFromCart,
  onUpdateQuantity,
}: CartPageProps) {
  return (
    <main className="container mx-auto px-4 py-12">
      <button onClick={() => onViewChange('products')} className="flex items-center text-indigo-600 font-semibold mb-8 hover:underline">
        <ArrowLeft className="h-5 w-5 mr-2" /> Kembali ke Produk
      </button>
      <h2 className="text-4xl font-extrabold text-center mb-10">Keranjang Belanja Anda</h2>
      {isMessageVisible && (
        <div className="fixed top-20 right-4 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 shadow-lg rounded-lg transform transition-transform duration-300 animate-fade-in-right z-[100]" role="alert">
          <p className="font-bold">Berhasil!</p>
          <p>{message}</p>
        </div>
      )}
      {cart.length === 0 ? (
        <div className="text-center bg-white p-12 rounded-xl shadow-md">
          <p className="text-gray-500 text-lg">Keranjang Anda kosong.</p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-xl p-8 max-w-4xl mx-auto">
          <div className="space-y-6">
            {cart.map(item => (
              <div key={`${item.id}-${item.size}-${item.color}`} className="flex items-center justify-between p-4 border-b last:border-b-0">
                <div className="flex items-center space-x-4">
                  <img src={item.images[0]} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
                  <div>
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <p className="text-gray-500">Ukuran: {item.size}</p>
                    <p className="text-gray-500 flex items-center">
                      Warna: <span className="inline-block w-4 h-4 rounded-full ml-2 border border-gray-300" style={{ backgroundColor: item.color || '#fff' }}></span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.size, item.color, -1)}
                      className="bg-gray-200 text-gray-700 rounded-full p-1 hover:bg-gray-300 transition duration-300"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="text-lg font-bold">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.size, item.color, 1)}
                      className="bg-gray-200 text-gray-700 rounded-full p-1 hover:bg-gray-300 transition duration-300"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xl font-bold text-indigo-600">
                    Rp{(item.price * item.quantity).toLocaleString('id-ID')}
                  </p>
                  <button
                    onClick={() => onRemoveFromCart(item.id, item.size, item.color)}
                    className="text-red-500 hover:text-red-700 transition duration-300"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-dashed flex justify-between items-center">
            <p className="text-2xl font-extrabold text-gray-800">Total:</p>
            <p className="text-3xl font-extrabold text-indigo-600">
              Rp{cart.reduce((total, item) => total + item.price * item.quantity, 0).toLocaleString('id-ID')}
            </p>
          </div>
          <button
            onClick={onCheckout}
            disabled={isLoading}
            className="mt-8 w-full bg-indigo-600 text-white font-bold py-4 rounded-full text-lg shadow-lg hover:bg-indigo-700 transition transform hover:scale-105 duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <>
                <Truck className="h-5 w-5 animate-pulse" />
                <span>Memproses...</span>
              </>
            ) : (
              <>
                <CreditCard className="h-5 w-5" />
                <span>Bayar Sekarang</span>
              </>
            )}
          </button>
        </div>
      )}
    </main>
  );
}