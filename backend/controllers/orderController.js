const pool = require('../config/db');

/**
 * CREATE ORDER
 */
const addOrderItems = async (req, res) => {
  try {
    const { orderItems, totalPrice } = req.body;
    const userId = req.user.id;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    const [orderResult] = await pool.query(
      'INSERT INTO orders (user_id, total_price, status) VALUES (?, ?, ?)',
      [userId, parseFloat(totalPrice), 'pending']
    );

    const orderId = orderResult.insertId;

    for (let item of orderItems) {
      await pool.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
        [orderId, item.product_id, item.quantity, item.price]
      );
    }

    res.status(201).json({
      message: 'Order placed successfully',
      orderId
    });

  } catch (error) {
    console.error('ORDER ERROR:', error);
    res.status(500).json({ message: error.message });
  }
};


/**
 * GET USER ORDERS
 */
const getMyOrders = async (req, res) => {
  try {
    const [orders] = await pool.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC',
      [req.user.id]
    );

    for (let order of orders) {
      const [items] = await pool.query(
        `SELECT oi.*, p.name, p.image 
         FROM order_items oi
         JOIN products p ON p.id = oi.product_id
         WHERE oi.order_id = ?`,
        [order.id]
      );
      order.items = items;
    }

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * ADMIN - GET ALL ORDERS
 */
const getOrders = async (req, res) => {
  try {
    const [orders] = await pool.query(
      `SELECT o.*, u.name AS user_name, u.email AS user_email
       FROM orders o
       JOIN users u ON u.id = o.user_id
       ORDER BY o.id DESC`
    );

    for (let order of orders) {
      const [items] = await pool.query(
        `SELECT oi.*, p.name, p.image 
         FROM order_items oi
         JOIN products p ON p.id = oi.product_id
         WHERE oi.order_id = ?`,
        [order.id]
      );
      order.items = items;
    }

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * 🔥 ADMIN - MARK SHIPPED + REALTIME NOTIFY
 */
const updateOrderToShipped = async (req, res) => {
  try {
    const [order] = await pool.query(
      'SELECT * FROM orders WHERE id = ?',
      [req.params.id]
    );

    if (order.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    await pool.query(
      'UPDATE orders SET status = ? WHERE id = ?',
      ['shipped', req.params.id]
    );

    // ✅ SOCKET EMIT
    const io = req.app.get('io');
    io.emit('orderShipped', {
      orderId: req.params.id,
      userId: order[0].user_id,
      message: '📦 Your order has been shipped!'
    });

    res.json({ message: 'Order marked as shipped' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/**
 * CANCEL ORDER
 */
const cancelOrder = async (req, res) => {
  try {
    const [order] = await pool.query(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );

    if (order.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    await pool.query('DELETE FROM order_items WHERE order_id = ?', [req.params.id]);
    await pool.query('DELETE FROM orders WHERE id = ?', [req.params.id]);

    res.json({ message: 'Order removed successfully' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  addOrderItems,
  getMyOrders,
  getOrders,
  updateOrderToShipped,
  cancelOrder
};