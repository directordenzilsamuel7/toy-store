import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate(); // ✅ added

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('/api/products');
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);

  return (
    <div style={{ background: '#f3f3f3', minHeight: '100vh' }}>
      
      {/* HERO */}
      <section style={{
        background: 'linear-gradient(to right, #232f3e, #37475a)',
        color: 'white',
        padding: '40px 20px',
        textAlign: 'center'
      }}>
        <h1>Welcome to Toy Universe</h1>
        <p>Find the best toys for kids</p>
      </section>

      {/* PRODUCTS */}
      <section style={{ padding: '30px' }}>
        <h2 style={{ marginBottom: '20px' }}>Featured Products</h2>

        {loading ? (
          <p>Loading toys...</p>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '20px'
          }}>
            {products.map((product) => (
              <div key={product.id} style={{
                background: '#fff',
                borderRadius: '8px',
                padding: '15px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}>

                {/* IMAGE */}
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '180px',
                    objectFit: 'cover',
                    borderRadius: '6px'
                  }}
                  onError={(e) => {
                    e.target.src = 'https://dummyimage.com/300x200/cccccc/000000&text=Toy';
                  }}
                />

                {/* CONTENT */}
                <div style={{ marginTop: '10px' }}>
                  <h4 style={{
                    fontSize: '16px',
                    minHeight: '40px'
                  }}>
                    {product.name}
                  </h4>

                  <p style={{
                    fontWeight: 'bold',
                    color: '#b12704',
                    margin: '8px 0'
                  }}>
                    ${Number(product.price).toFixed(2)}
                  </p>

                  {/* ✅ FIXED BUTTON */}
                  <button
                    onClick={() => {
                      addToCart(product);
                      navigate('/cart'); // ✅ redirect
                    }}
                    style={{
                      width: '100%',
                      padding: '8px',
                      background: '#ffd814',
                      border: 'none',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      fontWeight: 'bold'
                    }}
                  >
                    Add to Cart
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;