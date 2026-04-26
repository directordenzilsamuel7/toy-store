const jwt = require('jsonwebtoken');
const pool = require('../config/db');

// PROTECT ROUTE
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');

      // ✅ FIX: SQLite query
      const [users] = await pool.query(
        'SELECT id, name, email, role FROM users WHERE id = ?',
        [decoded.id]
      );

      if (users.length === 0) {
        return res.status(401).json({ message: 'User not found' });
      }

      req.user = users[0];

      next();
    } catch (error) {
      console.error('TOKEN ERROR:', error);
      return res.status(401).json({ message: 'Token failed' });
    }
  } else {
    return res.status(401).json({ message: 'No token provided' });
  }
};

// ADMIN CHECK
const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Admin only' });
  }
};

module.exports = { protect, admin };