-- Create the Database
CREATE DATABASE IF NOT EXISTS toystore;
USE toystore;

-- Table: users
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: products
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    description TEXT,
    image VARCHAR(255) DEFAULT '/placeholder.jpg',
    category VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: cart
CREATE TABLE IF NOT EXISTS cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT DEFAULT 1,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Table: orders
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    status ENUM('pending', 'completed', 'shipped', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Table: order_items
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Insert dummy admin (password is 'admin123' manually hashed with bcrypt if needed, but for simplicity we will register it later via the API, here we just insert a dummy plaintext for structure matching, but it's better to create via registration to hash properly). We'll leave dummy users for API creation.

-- Insert Dummy Products
INSERT INTO products (name, price, description, category, image) VALUES 
('Classic Teddy Bear', 19.99, 'Super soft brown teddy bear, perfect for hugging.', 'soft toys', '/images/teddy.jpg'),
('Stuffed Elephant', 24.50, 'Large elephant soft toy with floppy ears.', 'soft toys', '/images/elephant.jpg'),
('Galactic Action Figure', 14.99, 'Fully posable action figure with shiny armor and accessories.', 'action figures', '/images/action-figure.jpg'),
('Superhero Set', 39.99, 'Set of 4 diverse superhero figures with capes.', 'action figures', '/images/heroes.jpg'),
('Alphabet Blocks', 29.99, 'Wooden building blocks featuring letters and numbers.', 'educational toys', '/images/blocks.jpg'),
('Science Chemistry Kit', 45.00, 'Beginner chemistry set for kids. Safe and fun experiments!', 'educational toys', '/images/chemistry.jpg'),
('Remote Control Car', 55.00, 'Fast remote control race car with rechargeable battery.', 'electronics', '/images/rc-car.jpg'),
('Magic Puzzle Cube', 9.99, 'Classic 3x3 puzzle cube for brain training.', 'educational toys', '/images/cube.jpg');
