// src/app/page.tsx
"use client";

import { useState, useEffect } from 'react';
import Header from '../components/header';
import HeroSection from '../components/hero-section';
import ProductList from '../components/product-list';
import ProductDetailsPage from '../components/product-details-page';
import CartPage from '../components/cart-page';
import Footer from '../components/footer';
import WishlistPage from '../components/wishlist-page';
import OrderHistoryPage from '../components/order-history-page';
import ProfilePage from '../components/profile-page';
import AuthForm from '../components/auth-form';

import AdminDashboardPage from '../components/admin/admin-dashboard-page';
import AdminProductsPage from '../components/admin/admin-products-page';
import AdminOrdersPage from '../components/admin/admin-orders-page';
import AdminUsersPage from '../components/admin/admin-users-page';

import { Product } from '../components/product-card';
import './custom-animations.css';

// --- DATA PRODUK TIRUAN (MOCK DATA) ---
interface CartItem extends Product {
  size: number | null;
  color: string | null;
  quantity: number;
  images: string[];
}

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

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

interface MidtransResponse {
  status_code: string;
  status_message: string;
  transaction_status: string;
}

declare global {
  interface Window {
    snap: {
      pay: (token: string, options: {
        onSuccess: (result: MidtransResponse) => void;
        onPending: (result: MidtransResponse) => void;
        onError: (result: MidtransResponse) => void;
        onClose: () => void;
      }) => void;
    };
  }
}

const mockProducts: Product[] = [
  {
    id: 'sku_1',
    name: 'Nike Air Max Plus (TN) Black/Grey',
    brand: 'Nike',
    price: 1899000,
    images: [
      '/download (7).jpeg',
      'https://placehold.co/600x400/1e3a8a/fff?text=Nike+Pegasus+2',
      'https://placehold.co/600x400/dc2626/fff?text=Nike+Pegasus+3',
    ],
    description: 'Sepatu lari yang responsif dan nyaman, ideal untuk latihan harian Anda.',
    sizes: [39, 40, 41, 42, 43],
    colors: ['#000000', '#1e3a8a', '#dc2626']
  },
  {
    id: 'sku_2',
    name: 'Nike Air Max 95 Neon',
    brand: 'Nike',
    price: 2500000,
    images: [
      '/Air max 95.jpeg',
      'https://placehold.co/600x400/ffffff/000?text=Adidas+Ultraboost+2',
      'https://placehold.co/600x400/6b7280/fff?text=Adidas+Ultraboost+3',
    ],
    description: 'Sepatu lari dengan bantalan empuk dan pengembalian energi luar biasa.',
    sizes: [40, 41, 42, 43, 44],
    colors: ['#ffffff', '#6b7280', '#16a34a']
  },
  {
    id: 'sku_3',
    name: 'Nike Air Max Plus Seafoam',
    brand: 'Nike',
    price: 1750000,
    images: [
      '/Nike tn “seafoam” broken sneakers.jpeg',
      'https://placehold.co/600x400/fde047/000?text=New+Balance+Rebel+2',
      'https://placehold.co/600x400/f97316/fff?text=New+Balance+Rebel+3',
    ],
    description: 'Sepatu ringan dan cepat, sempurna untuk lari cepat dan balapan.',
    sizes: [38, 39, 40, 41, 42],
    colors: ['#fde047', '#f97316']
  },
  {
    id: 'sku_4',
    name: 'Gel-Kayano 28',
    brand: 'Asics',
    price: 2100000,
    images: [
      '/IMG_2294.WEBP',
      'https://placehold.co/600x400/2563eb/fff?text=Asics+Kayano+2',
      'https://placehold.co/600x400/000000/fff?text=Asics+Kayano+3',
    ],
    description: 'Sepatu stabilitas yang menawarkan dukungan maksimal untuk pelari.',
    sizes: [41, 42, 43, 44, 45],
    colors: ['#2563eb', '#000000', '#14532d']
  },
  {
    id: 'sku_5',
    name: 'Cloudflow 3',
    brand: 'On Running',
    price: 2800000,
    images: [
      '/IMG_2295.WEBP',
      'https://placehold.co/600x400/9ca3af/fff?text=On+Cloudflow+2',
      'https://placehold.co/600x400/6b21a8/fff?text=On+Cloudflow+3',
    ],
    description: 'Sepatu lari ringan dan responsif, dirancang untuk kecepatan.',
    sizes: [40, 41, 42, 43],
    colors: ['#9ca3af', '#6b21a8']
  },
  {
    id: 'sku_6',
    name: 'Fresh Foam 880v12',
    brand: 'New Balance',
    price: 1950000,
    images: [
      '/IMG_2296.WEBP',
      'https://placehold.co/600x400/ffffff/000?text=NB+Fresh+Foam+2',
      'https://placehold.co/600x400/0369a1/fff?text=NB+Fresh+Foam+3',
    ],
    description: 'Sepatu lari serbaguna dengan bantalan yang lembut dan nyaman.',
    sizes: [39, 40, 41, 42],
    colors: ['#ffffff', '#0369a1']
  },
];


export default function App() {
  const [view, setView] = useState('products');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMessageVisible, setIsMessageVisible] = useState(false);

  const [filters, setFilters] = useState<{ brand: string, minPrice: number, maxPrice: number }>({ brand: '', minPrice: 0, maxPrice: 5000000 });
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'name-asc' | 'name-desc' | ''>('');

  const [wishlist, setWishlist] = useState<Product[]>([]);

  const [orderHistory, setOrderHistory] = useState<Order[]>([]);

  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const [isAdmin, setIsAdmin] = useState(false);
  const [adminProducts, setAdminProducts] = useState<Product[]>([]);
  const [adminOrders, setAdminOrders] = useState<Order[]>([]);
  const [adminUsers, setAdminUsers] = useState<User[]>([]);

  const adminToken = 'admin-token';
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient) {
      if (isAdmin && (view.startsWith('admin'))) {
        fetchAdminData();
      }
    }
  }, [isAdmin, view, isClient]);

  const fetchAdminData = async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    try {
      const productsRes = await fetch('http://localhost:3001/api/admin/products', { headers: { 'Authorization': `Bearer ${adminToken}` } });
      const ordersRes = await fetch('http://localhost:3001/api/admin/orders', { headers: { 'Authorization': `Bearer ${adminToken}` } });
      const usersRes = await fetch('http://localhost:3001/api/admin/users', { headers: { 'Authorization': `Bearer ${adminToken}` } });

      const productsData = await productsRes.json();
      const ordersData = await ordersRes.json();
      const usersData = await usersRes.json();

      setAdminProducts(productsData);
      setAdminOrders(ordersData);
      setAdminUsers(usersData);
    } catch (error) {
      console.error('Gagal mengambil data admin:', error);
      setMessage('Gagal mengambil data admin.');
    }
  };

  const handleAddProduct = async (product: Product) => {
    try {
      await fetch('http://localhost:3001/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${adminToken}` },
        body: JSON.stringify(product),
      });
      fetchAdminData();
      setMessage('Produk berhasil ditambahkan.');
    } catch (error) {
      setMessage('Gagal menambahkan produk.');
    }
  };

  const handleEditProduct = async (product: Product) => {
    try {
      await fetch(`http://localhost:3001/api/admin/products/${product.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${adminToken}` },
        body: JSON.stringify(product),
      });
      fetchAdminData();
      setMessage('Produk berhasil diperbarui.');
    } catch (error) {
      setMessage('Gagal memperbarui produk.');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      await fetch(`http://localhost:3001/api/admin/products/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${adminToken}` },
      });
      fetchAdminData();
      setMessage('Produk berhasil dihapus.');
    } catch (error) {
      setMessage('Gagal menghapus produk.');
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: 'Diproses' | 'Dikirim' | 'Terkirim') => {
    try {
      await fetch(`http://localhost:3001/api/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${adminToken}` },
        body: JSON.stringify({ status }),
      });
      fetchAdminData();
      setMessage(`Status pesanan #${orderId.slice(-6)} diperbarui.`);
    } catch (error) {
      setMessage('Gagal memperbarui status pesanan.');
    }
  };

  const handleDeleteUser = async (id: string) => {
    try {
      await fetch(`http://localhost:3001/api/admin/users/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${adminToken}` },
      });
      fetchAdminData();
      setMessage('Pengguna berhasil dihapus.');
    } catch (error) {
      setMessage('Gagal menghapus pengguna.');
    }
  };

  useEffect(() => {
    if (isClient) {
      try {
        const savedCart = window.localStorage.getItem('cart');
        if (savedCart) {
          setCart(JSON.parse(savedCart));
        }
        const savedWishlist = window.localStorage.getItem('wishlist');
        if (savedWishlist) {
          setWishlist(JSON.parse(savedWishlist));
        }
        const savedOrders = window.localStorage.getItem('orderHistory');
        if (savedOrders) {
          setOrderHistory(JSON.parse(savedOrders));
        }
      } catch (error) {
        console.error('Failed to load data from localStorage:', error);
      }
    }
  }, [isClient]);

  useEffect(() => {
    if (isClient) {
      try {
        window.localStorage.setItem('cart', JSON.stringify(cart));
        window.localStorage.setItem('wishlist', JSON.stringify(wishlist));
        window.localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
      } catch (error) {
        console.error('Failed to save data to localStorage:', error);
      }
    }
  }, [cart, wishlist, orderHistory, isClient]);

  useEffect(() => {
    if (message) {
      setIsMessageVisible(true);
      const timer = setTimeout(() => {
        setIsMessageVisible(false);
        setMessage('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleViewChange = (newView: string) => {
    setMessage('');
    setIsMessageVisible(false);
    setView(newView);
  };

  const handleLoginSuccess = (email: string, name: string) => {
    setIsLoggedIn(true);
    setIsAuthModalOpen(false);
    setUserEmail(email);
    setUserName(name);
    setMessage(`Berhasil login sebagai ${name}!`);

    if (email === 'admin@example.com') {
      setIsAdmin(true);
      setMessage('Berhasil login sebagai Admin!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail('');
    setUserName('');
    setIsAdmin(false);
    setMessage('Berhasil logout.');
  };

  const addToCart = (product: Product, size: number | null, color: string | null) => {
    if (!isLoggedIn) {
      setIsAuthModalOpen(true);
      return;
    }

    const newItem: CartItem = { ...product, size, color, quantity: 1, images: product.images };

    const existingItem = cart.find(item => item.id === product.id && item.size === size && item.color === color);

    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id && item.size === size && item.color === color
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, newItem]);
    }
    setMessage(`${product.name} (Ukuran ${size}, Warna ${color}) telah ditambahkan ke keranjang.`);
    setView('products');
  };

  const removeFromCart = (id: string, size: number | null, color: string | null) => {
    setCart(cart.filter(item => !(item.id === id && item.size === size && item.color === color)));
    setMessage('Produk berhasil dihapus dari keranjang.');
  };

  const updateQuantity = (id: string, size: number | null, color: string | null, change: number) => {
    const updatedCart = cart.map(item => {
      if (item.id === id && item.size === size && item.color === color) {
        const newQuantity = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQuantity };
      }
      return item;
    });
    setCart(updatedCart);
    const item = updatedCart.find(item => item.id === id && item.size === size && item.color === color);
    if (item) {
        setMessage(`Jumlah produk ${item.name} diperbarui menjadi ${item.quantity}.`);
    }
  };

  const handleCheckout = async () => {
    if (!isLoggedIn) {
      setIsAuthModalOpen(true);
      return;
    }

    setIsLoading(true);
    setMessage('Menghubungkan ke Midtrans...');

    const orderId = `ORDER-${Date.now()}`;
    const totalGrossAmount = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const orderItems: OrderItem[] = cart.map(item => ({
        id: item.id,
        name: item.name,
        brand: item.brand,
        price: item.price,
        images: item.images,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
    }));

    const orderPayload = {
      orderId: orderId,
      grossAmount: totalGrossAmount,
      items: cart.map(item => ({
        id: item.id,
        name: `${item.name} - Ukuran ${item.size} - Warna ${item.color}`,
        price: item.price,
        quantity: item.quantity,
      }))
    };

    try {
      const response = await fetch('http://localhost:3001/api/midtrans/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${adminToken}` },
        body: JSON.stringify(orderPayload),
      });

      const data = await response.json();
      const token = data.token;

      if (typeof window.snap !== 'undefined' && token) {
        window.snap.pay(token, {
          onSuccess: function(result: MidtransResponse) {
            setMessage('Pembayaran berhasil! Terima kasih.');
            console.log(result);

            const newOrder: Order = {
              id: orderId,
              items: orderItems,
              total: totalGrossAmount,
              status: 'Diproses',
              date: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }),
            };
            setOrderHistory(prevHistory => [...prevHistory, newOrder]);

            setCart([]);
            setView('products');
            window.localStorage.removeItem('cart');
          },
          onPending: function(result: MidtransResponse) {
            setMessage('Pembayaran Anda sedang menunggu konfirmasi.');
            console.log(result);
          },
          onError: function(result: MidtransResponse) {
            setMessage('Terjadi kesalahan saat pembayaran.');
            console.log(result);
          },
          onClose: function() {
            setMessage('Anda menutup pop-up pembayaran.');
          }
        });
      } else {
        setMessage('Midtrans Snap tidak tersedia atau token tidak valid.');
      }
    } catch (error) {
      console.error('Error during checkout:', error);
      setMessage('Gagal memproses checkout. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const filteredAndSortedProducts = mockProducts
    .filter(product => {
      const brandMatch = filters.brand === '' || product.brand === filters.brand;
      const priceMatch = product.price >= filters.minPrice && product.price <= filters.maxPrice;
      return brandMatch && priceMatch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') {
        return a.price - b.price;
      }
      if (sortBy === 'price-desc') {
        return b.price - a.price;
      }
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'name-desc') {
        return b.name.localeCompare(a.name);
      }
      return 0;
    });

  const toggleWishlist = (product: Product) => {
    if (!isLoggedIn) {
      setIsAuthModalOpen(true);
      return;
    }
    setWishlist(prevWishlist => {
      const isExist = prevWishlist.some(item => item.id === product.id);
      if (isExist) {
        setMessage(`${product.name} dihapus dari wishlist.`);
        return prevWishlist.filter(item => item.id !== product.id);
      } else {
        setMessage(`${product.name} ditambahkan ke wishlist.`);
        return [...prevWishlist, product];
      }
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans antialiased text-gray-800">
      {/* Kondisional rendering untuk Header */}
      {isClient && (
        <Header
          cartLength={cart.length}
          wishlistLength={wishlist.length}
          onViewChange={handleViewChange}
          isLoggedIn={isLoggedIn}
          isAdmin={isAdmin}
          onLogout={handleLogout}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
        />
      )}
      <main className="flex-grow">
        {view === 'products' && (
          <>
            <HeroSection />
            <ProductList
              products={filteredAndSortedProducts}
              onProductClick={(product) => { setSelectedProduct(product); handleViewChange('product-detail'); }}
              onToggleWishlist={toggleWishlist}
              isWishlisted={(product) => wishlist.some(item => item.id === product.id)}
              isMessageVisible={isMessageVisible}
              message={message}
              filters={filters}
              onFilterChange={setFilters}
              sortBy={sortBy}
              onSortByChange={setSortBy}
            />
          </>
        )}
        {view === 'product-detail' && selectedProduct && (
          <ProductDetailsPage
            product={selectedProduct}
            onBack={() => handleViewChange('products')}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            isWishlisted={wishlist.some(item => item.id === selectedProduct.id)}
          />
        )}
        {view === 'cart' && (
          <CartPage
            cart={cart}
            isLoading={isLoading}
            isMessageVisible={isMessageVisible}
            message={message}
            onViewChange={handleViewChange}
            onCheckout={handleCheckout}
            onRemoveFromCart={removeFromCart}
            onUpdateQuantity={updateQuantity}
          />
        )}
        {isClient && view === 'wishlist' && isLoggedIn && (
          <WishlistPage
            wishlist={wishlist}
            onProductClick={(product) => { setSelectedProduct(product); handleViewChange('product-detail'); }}
            onToggleWishlist={toggleWishlist}
            onViewChange={handleViewChange}
          />
        )}
        {isClient && view === 'orders' && isLoggedIn && (
          <OrderHistoryPage
            orders={orderHistory}
            onViewChange={handleViewChange}
          />
        )}
        {isClient && view === 'profile' && isLoggedIn && (
          <ProfilePage
            onViewChange={handleViewChange}
            userEmail={userEmail}
            userName={userName}
          />
        )}
        {isClient && view === 'admin' && isAdmin && (
          <AdminDashboardPage
            onViewChange={handleViewChange}
          />
        )}
        {isClient && view === 'admin-products' && isAdmin && (
          <AdminProductsPage
            products={adminProducts}
            onViewChange={handleViewChange}
            onAddProduct={handleAddProduct}
            onEditProduct={handleEditProduct}
            onDeleteProduct={handleDeleteProduct}
          />
        )}
        {isClient && view === 'admin-orders' && isAdmin && (
          <AdminOrdersPage
            orders={adminOrders}
            onViewChange={handleViewChange}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        )}
        {isClient && view === 'admin-users' && isAdmin && (
          <AdminUsersPage
            users={adminUsers}
            onViewChange={handleViewChange}
            onDeleteUser={handleDeleteUser}
          />
        )}
      </main>
      <Footer />
      {isClient && isAuthModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-2xl relative">
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <AuthForm onLoginSuccess={handleLoginSuccess} />
          </div>
        </div>
      )}
    </div>
  );
}