import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const CheckoutPage = () => {
  const { cart, getCartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect if not logged in
  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  // Redirect if cart empty
  useEffect(() => {
    if (user && cart.length === 0) navigate('/');
  }, [cart, user, navigate]);

  const placeOrder = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const orderItems = cart.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
        price: item.price,
      }));

      const res = await axios.post('/api/orders', {
        orderItems,
        totalPrice: getCartTotal(),
        shippingAddress: address,
        city,
        postalCode,
        country,
      });

      // ✅ clear cart
      clearCart();

      // ✅ redirect with success state
      navigate('/orders', {
        state: { success: true }
      });

    } catch (err) {
      console.error("ORDER ERROR:", err);
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: 'auto' }}>
      <h2 style={{ marginBottom: '20px' }}>Checkout</h2>

      {error && (
        <p style={{
          color: 'red',
          background: '#ffe6e6',
          padding: '10px',
          borderRadius: '6px',
          marginBottom: '15px'
        }}>
          {error}
        </p>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>

        {/* LEFT: FORM */}
        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px' }}>
          <h3>Shipping Address</h3>

          <form onSubmit={placeOrder}>
            <input
              type="text"
              placeholder="Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="Postal Code"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              required
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="Country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
              style={inputStyle}
            />

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '10px',
                background: '#ffd814',
                border: 'none',
                borderRadius: '20px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>

        {/* RIGHT: SUMMARY */}
        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px' }}>
          <h3>Order Summary</h3>

          {cart.map((item) => (
            <div key={item.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '10px'
            }}>
              <span>{item.name} × {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}

          <hr />

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontWeight: 'bold'
          }}>
            <span>Total</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '8px',
  margin: '10px 0',
  borderRadius: '6px',
  border: '1px solid #ccc'
};

export default CheckoutPage;