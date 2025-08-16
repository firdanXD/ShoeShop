// server.js
import express from 'express';
import cors from 'cors';
import midtransClient from 'midtrans-client';
import dotenv from 'dotenv';
import { v4 as uuidv4 } from 'uuid'; // Menggunakan uuid untuk ID unik

dotenv.config({ path: '.env.local' });

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// --- Database Tiruan (In-memory data store) ---
let products = [
  {
    id: 'sku_1',
    name: 'Air Zoom Pegasus 38',
    brand: 'Nike',
    price: 1899000,
    images: ['https://placehold.co/600x400/000/fff?text=Nike+Pegasus+1'],
    description: 'Sepatu lari yang responsif dan nyaman, ideal untuk latihan harian Anda.',
    sizes: [39, 40, 41, 42, 43],
    colors: ['#000000', '#1e3a8a', '#dc2626'],
  },
  {
    id: 'sku_2',
    name: 'Ultraboost 22',
    brand: 'Adidas',
    price: 2500000,
    images: ['https://placehold.co/600x400/1e40af/fff?text=Adidas+Ultraboost+1'],
    description: 'Sepatu lari dengan bantalan empuk dan pengembalian energi luar biasa.',
    sizes: [40, 41, 42, 43, 44],
    colors: ['#ffffff', '#6b7280', '#16a34a'],
  },
];

let orders = [
  {
    id: 'order-1',
    userEmail: 'admin@example.com',
    items: [{ id: 'sku_1', name: 'Air Zoom Pegasus 38', quantity: 1, price: 1899000 }],
    total: 1899000,
    status: 'Diproses',
    date: '10 Agustus 2025',
  },
];

let users = [
  { id: 'user-1', name: 'Admin', email: 'admin@example.com', password: 'admin', role: 'admin' },
  { id: 'user-2', name: 'Pengguna', email: 'user@example.com', password: 'user', role: 'user' },
];

// --- Middleware Otentikasi Admin ---
const adminAuthMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    if (token === 'admin-token') { 
      next();
    } else {
      res.status(403).json({ error: 'Akses ditolak. Token tidak valid.' });
    }
  } else {
    res.status(401).json({ error: 'Akses ditolak. Header Authorization tidak ditemukan.' });
  }
};

// --- Endpoint Autentikasi (untuk login dan registrasi) ---
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    const token = user.role === 'admin' ? 'admin-token' : 'user-token';
    res.json({ token, user: { name: user.name, email: user.email, role: user.role } });
  } else {
    res.status(401).json({ error: 'Email atau kata sandi salah.' });
  }
});

// --- Endpoint Midtrans ---
app.post('/api/midtrans/token', async (req, res) => {
  try {
    const { orderId, grossAmount, items } = req.body;
    
    const serverKey = process.env.MIDTRANS_SERVER_KEY;
    const clientKey = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY;

    if (!serverKey || !clientKey) {
      console.error('Environment variable MIDTRANS_SERVER_KEY or NEXT_PUBLIC_MIDTRANS_CLIENT_KEY is not set.');
      return res.status(500).json({ error: 'Server configuration error' });
    }

    const snap = new midtransClient.Snap({
      isProduction: false,
      serverKey: serverKey,
      clientKey: clientKey,
    });

    const transactionParameters = {
      transaction_details: {
        order_id: orderId,
        gross_amount: grossAmount,
      },
      item_details: items,
      credit_card: {
        secure: true,
      },
    };

    const transaction = await snap.createTransaction(transactionParameters);
    const token = transaction.token;
    console.log('Midtrans transaction token created:', token);
    return res.json({ token });
  } catch (error) {
    console.error('Error creating Midtrans transaction:', error);
    return res.status(500).json({ error: 'Failed to create Midtrans transaction' });
  }
});

// --- Endpoint Admin Dashboard (Dilindungi Middleware) ---
app.get('/api/admin/products', adminAuthMiddleware, (req, res) => {
  res.json(products);
});

app.post('/api/admin/products', adminAuthMiddleware, (req, res) => {
  const newProduct = { id: uuidv4(), ...req.body };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put('/api/admin/products/:id', adminAuthMiddleware, (req, res) => {
  const { id } = req.params;
  const productIndex = products.findIndex(p => p.id === id);
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Produk tidak ditemukan.' });
  }
  products[productIndex] = { ...products[productIndex], ...req.body };
  res.json(products[productIndex]);
});

app.delete('/api/admin/products/:id', adminAuthMiddleware, (req, res) => {
  const { id } = req.params;
  products = products.filter(p => p.id !== id);
  res.status(204).end();
});

app.get('/api/admin/orders', adminAuthMiddleware, (req, res) => {
  res.json(orders);
});

app.put('/api/admin/orders/:id/status', adminAuthMiddleware, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const order = orders.find(o => o.id === id);
  if (!order) {
    return res.status(404).json({ error: 'Pesanan tidak ditemukan.' });
  }
  order.status = status;
  res.json(order);
});

app.get('/api/admin/users', adminAuthMiddleware, (req, res) => {
  res.json(users);
});

app.delete('/api/admin/users/:id', adminAuthMiddleware, (req, res) => {
  const { id } = req.params;
  users = users.filter(u => u.id !== id);
  res.status(204).end();
});

app.listen(port, () => {
  console.log(`Express.js server is running at http://localhost:${port}`);
});
