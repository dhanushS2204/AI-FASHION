import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || process.env.VITE_ADMIN_EMAIL || 'admin@example.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || process.env.VITE_ADMIN_PASSWORD || 'password';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'admin-secret-token';
const ADMIN_NAME = process.env.ADMIN_NAME || 'Admin User';

let ADMIN_PROFILE = {
  name: ADMIN_NAME,
  email: ADMIN_EMAIL,
  role: 'Super Admin',
};

// Mock data stores
const USERS = [
  { id: 1, name: 'Jane Cooper', email: 'jane.cooper@example.com', joined: '2025-05-17' },
  { id: 2, name: 'Cody Fisher', email: 'cody.fisher@example.com', joined: '2025-05-16' },
  { id: 3, name: 'Esther Howard', email: 'esther.howard@example.com', joined: '2025-05-15' },
];

const BRANDS = [
  { id: 1, name: 'Nike' },
  { id: 2, name: 'Adidas' },
  { id: 3, name: 'Puma' },
];

const ORDERS = [
  { id: 12345, user: 'Jane Cooper', total: 120.5, date: '2025-06-10' },
  { id: 12346, user: 'Cody Fisher', total: 89.99, date: '2025-06-11' },
];

const dashboardData = {
  stats: [
    { title: 'Total Users', value: '12,450', change: '+12.5%', icon: 'users' },
    { title: 'Total Brands', value: '320', change: '+8.2%', icon: 'brands' },
    { title: 'Total Orders', value: '8,756', change: '+15.3%', icon: 'orders' },
    { title: 'Total Revenue', value: '$1.45M', change: '+16.7%', icon: 'revenue' },
  ],
  lineChart: {
    labels: ['May 17', 'May 24', 'May 31', 'Jun 7', 'Jun 14'],
    series: {
      revenue: [22000, 33000, 28000, 41000, 52000],
      orders: [400, 480, 430, 560, 610],
    },
  },
  pieChart: {
    labels: ['Nike', 'Adidas', 'Puma', 'Apple', 'Others'],
    values: [28, 22, 18, 15, 17],
  },
  topBrands: [
    { name: 'Nike', value: 28 },
    { name: 'Adidas', value: 22 },
    { name: 'Puma', value: 18 },
    { name: 'Apple', value: 15 },
    { name: 'Others', value: 17 },
  ],
  recentUsers: [
    { name: 'Jane Cooper', email: 'jane.cooper@example.com', date: 'May 17, 2025' },
    { name: 'Cody Fisher', email: 'cody.fisher@example.com', date: 'May 16, 2025' },
    { name: 'Esther Howard', email: 'esther.howard@example.com', date: 'May 15, 2025' },
  ],
  recentActivities: [
    { title: "Brand 'Nike' was onboarded", time: '2 mins ago' },
    { title: "User 'Jane Cooper' registered", time: '15 mins ago' },
    { title: "Order #12345 was placed", time: '1 hour ago' },
  ],
};

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace('Bearer ', '');
  if (token !== ADMIN_TOKEN) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  next();
}

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    return res.json({ token: ADMIN_TOKEN, user: ADMIN_PROFILE });
  }
  return res.status(401).json({ message: 'Invalid email or password' });
});

app.get('/api/profile', verifyToken, (req, res) => {
  res.json({ user: ADMIN_PROFILE });
});

app.put('/api/profile', verifyToken, (req, res) => {
  const { name, email } = req.body;
  if (name) ADMIN_PROFILE.name = name;
  if (email) ADMIN_PROFILE.email = email;
  return res.json({ user: ADMIN_PROFILE });
});

// Users endpoints
app.get('/api/users', verifyToken, (req, res) => {
  res.json({ users: USERS });
});

app.post('/api/users', verifyToken, (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ message: 'Missing fields' });
  const id = USERS.length ? USERS[USERS.length - 1].id + 1 : 1;
  const user = { id, name, email, joined: new Date().toISOString().slice(0, 10) };
  USERS.push(user);
  res.status(201).json({ user });
});

app.delete('/api/users/:id', verifyToken, (req, res) => {
  const id = Number(req.params.id);
  const idx = USERS.findIndex((u) => u.id === id);
  if (idx === -1) return res.status(404).json({ message: 'User not found' });
  USERS.splice(idx, 1);
  res.json({ success: true });
});

// Brands & Orders
app.get('/api/brands', verifyToken, (req, res) => {
  res.json({ brands: BRANDS });
});

app.get('/api/orders', verifyToken, (req, res) => {
  res.json({ orders: ORDERS });
});

app.get('/api/dashboard', verifyToken, (req, res) => {
  res.json(dashboardData);
});

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
  });
}

function startServer(startPort) {
  const server = app.listen(startPort, () => {
    console.log(`API server running on http://localhost:${startPort}`);
  });

  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      console.warn(`Port ${startPort} in use, trying ${startPort + 1}...`);
      setTimeout(() => startServer(startPort + 1), 300);
    } else {
      console.error('Server error:', err);
    }
  });
}

startServer(Number(port));
