const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const http = require('http'); // ✅ NEW
const { Server } = require('socket.io'); // ✅ NEW

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();


// ─── CORS ─────────────────────────────────────────────
app.use(cors({
  origin: true,
  credentials: true,
}));
app.options('*', cors());


// ─── MIDDLEWARE ───────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// ─── STATIC FILES ─────────────────────────────────────
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/images', express.static(path.join(__dirname, 'public/images')));


// ─── ROOT ─────────────────────────────────────────────
app.get('/', (req, res) => {
  res.send('🚀 API is running...');
});


// ─── ROUTES ───────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);


// ─── HEALTH ───────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date() });
});


// ─── 404 ──────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});


// ─── ERROR HANDLER ────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('❌ ERROR:', err.message);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
  });
});


// ─── 🔥 SOCKET + SERVER (FINAL FIX) ───────────────────

// create HTTP server
const startServer = (port) => {
  const server = http.createServer(app);

  const io = new Server(server, {
    cors: {
      origin: "*",
    }
  });

  // socket connection
  io.on('connection', (socket) => {
    console.log('🟢 User connected:', socket.id);

    socket.on('disconnect', () => {
      console.log('🔴 User disconnected');
    });
  });

  // make io accessible in controllers
  app.set('io', io);

  server.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`⚠️ Port ${port} busy → trying ${port + 1}`);
      startServer(port + 1);
    } else {
      console.error('❌ Server error:', err);
    }
  });
};

const PORT = process.env.PORT || 5001;
startServer(PORT);