const pool = require('./config/db');

const products = [
  {
    name: "Spider-Man Action Figure",
    price: 20,
    image: "/images/spiderman.jpg",
    category: "Superhero",
    description: "High-quality Spider-Man action figure with detailed design and movable joints."
  },
  {
    name: "Batman Dark Knight Figure",
    price: 25,
    image: "/images/batman.jpg",
    category: "Superhero",
    description: "Premium Batman figure featuring iconic suit and strong build."
  },
  {
    name: "Remote Control Car",
    price: 30,
    image: "/images/rc-car.jpg",
    category: "Vehicles",
    description: "Fast and durable remote control car with smooth handling."
  },
  {
    name: "Barbie Fashion Doll",
    price: 18,
    image: "/images/barbie.jpg",
    category: "Dolls",
    description: "Stylish Barbie doll with modern outfit and accessories."
  },
  {
    name: "LEGO Building Set",
    price: 35,
    image: "/images/lego.jpg",
    category: "Educational",
    description: "Creative LEGO building kit to enhance problem-solving skills."
  },
  {
    name: "Teddy Bear Soft Toy",
    price: 15,
    image: "/images/teddy.jpg",
    category: "Soft Toys",
    description: "Soft and cuddly teddy bear made with premium fabric."
  },
  {
    name: "Dinosaur Toy Set",
    price: 22,
    image: "/images/dinosaur.jpg",
    category: "Animals",
    description: "Realistic dinosaur figures set for fun and learning."
  },
  {
    name: "Puzzle Game Board",
    price: 12,
    image: "/images/puzzle.jpg",
    category: "Educational",
    description: "Brain-boosting puzzle game for kids."
  },
  {
    name: "Toy Kitchen Set",
    price: 40,
    image: "/images/kitchen.jpg",
    category: "Role Play",
    description: "Complete toy kitchen set with accessories."
  },
  {
    name: "Mini Drone Toy",
    price: 50,
    image: "/images/drone.jpg",
    category: "Electronics",
    description: "Mini drone with stable flight and easy controls."
  }
];

const seedProducts = async () => {
  try {
    for (let p of products) {
      await pool.query(
        'INSERT INTO products (name, price, image, category, description) VALUES (?, ?, ?, ?, ?)',
        [p.name, p.price, p.image, p.category, p.description]
      );
    }

    console.log("✅ Products inserted successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Seed error:", error);
    process.exit(1);
  }
};

seedProducts();