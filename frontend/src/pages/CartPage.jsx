import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { Trash2, Plus, Minus } from 'lucide-react';

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // ✅ HANDLE CHECKOUT FLOW
  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
    } else {
      navigate('/checkout');
    }
  };

  // ✅ EMPTY CART UI
  if (cart.length === 0) {
    return (
      <div style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <h2>Your Cart is Empty</h2>
        <p style={{ margin: '20px 0' }}>
          Looks like you haven't added anything yet.
        </p>
        <Link to="/" style={{
          background: '#ffd814',
          padding: '10px 20px',
          borderRadius: '20px',
          textDecoration: 'none',
          color: 'black',
          fontWeight: 'bold'
        }}>
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '2fr 1fr',
      gap: '30px',
      padding: '40px',
      background: '#f3f3f3',
      minHeight: '100vh'
    }}>

      {/* LEFT: CART ITEMS */}
      <div>
        <h2>Shopping Cart</h2>

        {cart.map((item) => (
          <div key={item.id} style={{
            display: 'flex',
            alignItems: 'center',
            background: '#fff',
            padding: '15px',
            borderRadius: '8px',
            marginTop: '15px',
            gap: '15px'
          }}>

            {/* IMAGE */}
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: '80px',
                height: '80px',
                objectFit: 'cover',
                borderRadius: '6px'
              }}
              onError={(e) => {
                e.target.src = 'https://dummyimage.com/80x80/cccccc/000000&text=Toy';
              }}
            />

            {/* DETAILS */}
            <div style={{ flex: 1 }}>
              <h4>{item.name}</h4>
              <p style={{ color: '#b12704', fontWeight: 'bold' }}>
                ${Number(item.price).toFixed(2)}
              </p>
            </div>

            {/* ACTIONS */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              
              <button
                onClick={() => {
                  if (item.quantity > 1) {
                    updateQuantity(item.id, item.quantity - 1);
                  }
                }}
                style={btnStyle}
              >
                <Minus size={16} />
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                style={btnStyle}
              >
                <Plus size={16} />
              </button>

              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  background: '#ff4d4d',
                  border: 'none',
                  padding: '8px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: 'white'
                }}
              >
                <Trash2 size={16} />
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* RIGHT: SUMMARY */}
      <div style={{
        background: '#fff',
        padding: '20px',
        borderRadius: '8px',
        height: 'fit-content'
      }}>
        <h3>Order Summary</h3>

        <div style={{ marginTop: '20px' }}>
          <div style={rowStyle}>
            <span>Items ({cart.reduce((tot, item) => tot + item.quantity, 0)})</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>

          <div style={rowStyle}>
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div style={{ ...rowStyle, fontWeight: 'bold', fontSize: '18px' }}>
            <span>Total</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>

          <button
            onClick={handleCheckout}
            style={{
              width: '100%',
              marginTop: '20px',
              padding: '10px',
              background: '#ffd814',
              border: 'none',
              borderRadius: '20px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

// STYLES
const btnStyle = {
  background: '#eee',
  border: 'none',
  padding: '6px',
  borderRadius: '4px',
  cursor: 'pointer'
};

const rowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: '10px'
};

export default CartPage;