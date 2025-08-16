    // src/components/order-history-page.tsx
    import { ArrowLeft, Package, Clock, CheckCircle } from 'lucide-react';
    import React from 'react';
    import { Product } from './product-card';

    // Definisikan tipe untuk pesanan
    interface OrderItem {
    id: string;
    name: string;
    brand: string;
    price: number;
    images: string[];
    size: number | null;
    color: string | null;
    quantity: number;
    }

    interface Order {
    id: string;
    items: OrderItem[];
    total: number;
    status: 'Diproses' | 'Dikirim' | 'Terkirim';
    date: string;
    }

    interface OrderHistoryPageProps {
    orders: Order[];
    onViewChange: (view: string) => void;
    }

    export default function OrderHistoryPage({ orders, onViewChange }: OrderHistoryPageProps) {
    return (
        <main className="container mx-auto px-4 py-12">
        <button onClick={() => onViewChange('products')} className="flex items-center text-indigo-600 font-semibold mb-8 hover:underline">
            <ArrowLeft className="h-5 w-5 mr-2" /> Kembali ke Produk
        </button>
        <h2 className="text-4xl font-extrabold text-center mb-10">Riwayat Pesanan</h2>
        {orders.length === 0 ? (
            <div className="text-center bg-white p-12 rounded-xl shadow-md">
            <p className="text-gray-500 text-lg">Anda belum memiliki riwayat pesanan.</p>
            </div>
        ) : (
            <div className="space-y-8 max-w-4xl mx-auto">
            {orders.map(order => (
                <div key={order.id} className="bg-white rounded-3xl shadow-xl p-8">
                <div className="flex justify-between items-center mb-6 border-b pb-4">
                    <div>
                    <h3 className="text-xl font-bold text-gray-800 flex items-center">
                        <Package className="h-6 w-6 mr-2 text-indigo-600" /> Pesanan #{order.id.slice(-6)}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">Tanggal: {order.date}</p>
                    </div>
                    <div className={`
                    font-bold py-1 px-3 rounded-full text-sm
                    ${order.status === 'Diproses' ? 'bg-yellow-100 text-yellow-800' :
                        order.status === 'Dikirim' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                    }
                    `}>
                    {order.status}
                    </div>
                </div>
                <div className="space-y-4">
                    {order.items.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4">
                        <img src={item.images[0]} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
                        <div>
                        <p className="font-bold text-lg">{item.name}</p>
                        <p className="text-gray-500 text-sm">Ukuran: {item.size}, Warna: {item.color}</p>
                        <p className="text-gray-700 text-sm">{item.quantity} x Rp{item.price.toLocaleString('id-ID')}</p>
                        </div>
                    </div>
                    ))}
                </div>
                <div className="mt-6 pt-4 border-t border-dashed flex justify-between items-center">
                    <p className="text-xl font-bold text-gray-800">Total:</p>
                    <p className="text-2xl font-extrabold text-indigo-600">
                    Rp{order.total.toLocaleString('id-ID')}
                    </p>
                </div>
                </div>
            ))}
            </div>
        )}
        </main>
    );
    }