const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');
const bcrypt = require('bcryptjs');

async function initDB() {
  try {
    const db = await open({
      filename: path.join(__dirname, '..', 'toystore.db'),
      driver: sqlite3.Database
    });

    console.log('Connected to SQLite database.');

    await db.exec(`
      CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL,
          role TEXT DEFAULT 'user',
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS products (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          price REAL NOT NULL,
          description TEXT,
          image TEXT DEFAULT '/placeholder.jpg',
          category TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS cart (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          product_id INTEGER NOT NULL,
          quantity INTEGER DEFAULT 1,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
          FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS orders (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          total_price REAL NOT NULL,
          status TEXT DEFAULT 'pending',
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS order_items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          order_id INTEGER NOT NULL,
          product_id INTEGER NOT NULL,
          quantity INTEGER NOT NULL,
          price REAL NOT NULL,
          FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
          FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
      );
    `);

    // Insert Dummy Admin
    const salt = await bcrypt.genSalt(10);
    const hashedPass = await bcrypt.hash('admin123', salt);
    
    // Check if admin exists
    const admin = await db.get('SELECT * FROM users WHERE email = ?', ['admin@toystore.com']);
    if (!admin) {
      await db.run('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', 
        ['Admin User', 'admin@toystore.com', hashedPass, 'admin']
      );
      console.log('Inserted dummy admin user: admin@toystore.com / admin123');
    }

    // Insert Dummy Products
    const count = await db.get('SELECT COUNT(*) as c FROM products');
    if (count.c === 0) {
      const stmt = await db.prepare('INSERT INTO products (name, price, description, category, image) VALUES (?, ?, ?, ?, ?)');
      await stmt.run('Classic Teddy Bear', 19.99, 'Super soft brown teddy bear, perfect for hugging.', 'soft toys', 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=500&q=80');
      await stmt.run('Stuffed Elephant', 24.50, 'Large elephant soft toy with floppy ears.', 'soft toys', 'https://images.unsplash.com/photo-1549488344-c75c87a55255?w=500&q=80');
      await stmt.run('Galactic Action Figure', 14.99, 'Fully posable action figure with shiny armor and accessories.', 'action figures', 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=500&q=80');
      await stmt.run('Wooden Blocks', 29.99, 'Wooden building blocks featuring letters and numbers.', 'educational toys', 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500&q=80');
      await stmt.finalize();
      console.log('Inserted dummy products.');
    }

    console.log('Database initialization perfectly complete!');
    await db.close();
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
}

initDB();
