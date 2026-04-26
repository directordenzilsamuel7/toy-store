const express = require('express');
const router = express.Router();

const {
  addOrderItems,
  getMyOrders,
  getOrders,
  updateOrderToShipped,
  cancelOrder
} = require('../controllers/orderController');

const { protect, admin } = require('../middleware/authMiddleware');

// USER ROUTES
router.get('/myorders', protect, getMyOrders);
router.post('/', protect, addOrderItems);

// CANCEL ORDER (acts as delete)
router.put('/:id/cancel', protect, cancelOrder);

// ADMIN ROUTES
router.get('/', protect, admin, getOrders);
router.put('/:id/shipped', protect, admin, updateOrderToShipped);

module.exports = router;