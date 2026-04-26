const pool = require('../config/db');

// GET ALL PRODUCTS
const getProducts = async (req, res) => {
  try {
    const { category, search } = req.query;

    let query = 'SELECT * FROM products';
    let conditions = [];
    let params = [];

    if (category) {
      conditions.push('LOWER(category) LIKE ?');
      params.push(`%${category.toLowerCase()}%`);
    }

    if (search) {
      conditions.push('(LOWER(name) LIKE ? OR LOWER(description) LIKE ?)');
      params.push(`%${search.toLowerCase()}%`, `%${search.toLowerCase()}%`);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY id DESC';

    const [products] = await pool.query(query, params);

    res.json(products);
  } catch (error) {
    console.error('PRODUCT FETCH ERROR:', error);
    res.status(500).json({ message: 'Failed to fetch products' });
  }
};

// GET PRODUCT BY ID
const getProductById = async (req, res) => {
  try {
    const [products] = await pool.query(
      'SELECT * FROM products WHERE id = ?',
      [req.params.id]
    );

    if (products.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(products[0]);
  } catch (error) {
    console.error('GET PRODUCT ERROR:', error);
    res.status(500).json({ message: 'Error fetching product' });
  }
};

// CREATE PRODUCT
const createProduct = async (req, res) => {
  try {
    const { name, price, description, category, image } = req.body;

    if (!name || !price) {
      return res.status(400).json({ message: 'Name and price required' });
    }

    const [result] = await pool.query(
      'INSERT INTO products (name, price, description, category, image) VALUES (?, ?, ?, ?, ?)',
      [
        name,
        parseFloat(price),
        description || '',
        category || 'General',
        image || '/placeholder.jpg'
      ]
    );

    res.status(201).json({
      id: result.insertId,
      name,
      price,
      description,
      category,
      image
    });
  } catch (error) {
    console.error('CREATE PRODUCT ERROR:', error);
    res.status(500).json({ message: 'Error creating product' });
  }
};

// UPDATE PRODUCT
const updateProduct = async (req, res) => {
  try {
    const [existing] = await pool.query(
      'SELECT * FROM products WHERE id = ?',
      [req.params.id]
    );

    if (existing.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const current = existing[0];
    const { name, price, description, category, image } = req.body;

    await pool.query(
      `UPDATE products SET
        name = ?,
        price = ?,
        description = ?,
        category = ?,
        image = ?
      WHERE id = ?`,
      [
        name || current.name,
        price !== undefined ? parseFloat(price) : current.price,
        description !== undefined ? description : current.description,
        category || current.category,
        image || current.image,
        req.params.id
      ]
    );

    const [updated] = await pool.query(
      'SELECT * FROM products WHERE id = ?',
      [req.params.id]
    );

    res.json(updated[0]);
  } catch (error) {
    console.error('UPDATE PRODUCT ERROR:', error);
    res.status(500).json({ message: 'Error updating product' });
  }
};

// DELETE PRODUCT
const deleteProduct = async (req, res) => {
  try {
    const [existing] = await pool.query(
      'SELECT id FROM products WHERE id = ?',
      [req.params.id]
    );

    if (existing.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);

    res.json({ message: 'Product deleted' });
  } catch (error) {
    console.error('DELETE PRODUCT ERROR:', error);
    res.status(500).json({ message: 'Error deleting product' });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};