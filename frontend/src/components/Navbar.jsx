import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Settings } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { getCartCount } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isAdmin = user?.role === 'admin';

  return (
    <nav style={{
      background: '#131921',
      padding: '10px 20px',
      color: 'white'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>

        {/* LEFT SIDE */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>

          {/* LOGO */}
          <Link to={isAdmin ? "/admin" : "/"} style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#ff9900',
            textDecoration: 'none'
          }}>
            🧸 Toy Universe
          </Link>

          {/* ✅ HOME BUTTON (NEW) */}
          <Link to="/" style={{
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold'
          }}>
            Home
          </Link>

        </div>

        {/* SEARCH (hide for admin) */}
        {!isAdmin && (
          <div style={{ flex: 1, margin: '0 20px' }}>
            <input
              type="text"
              placeholder="Search toys..."
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: '4px',
                border: 'none'
              }}
            />
          </div>
        )}

        {/* RIGHT SIDE */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px'
        }}>

          {!user ? (
            <>
              <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>
                Login
              </Link>
              <Link to="/register" style={{
                background: '#ff9900',
                padding: '6px 12px',
                borderRadius: '4px',
                color: 'black',
                textDecoration: 'none',
                fontWeight: 'bold'
              }}>
                Register
              </Link>
            </>
          ) : isAdmin ? (
            // ✅ ADMIN VIEW
            <>
              <Link to="/admin" style={{ color: 'white' }}>
                <Settings size={22} />
              </Link>

              <button
                onClick={handleLogout}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer'
                }}
              >
                <LogOut size={22} />
              </button>
            </>
          ) : (
            // ✅ USER VIEW
            <>
              <Link to="/cart" style={{ position: 'relative', color: 'white' }}>
                <ShoppingCart size={22} />
                {getCartCount() > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '-6px',
                    right: '-8px',
                    background: '#ff9900',
                    color: 'black',
                    borderRadius: '50%',
                    width: '18px',
                    height: '18px',
                    fontSize: '11px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                  }}>
                    {getCartCount()}
                  </span>
                )}
              </Link>

              <Link to="/orders" style={{ color: 'white' }}>
                <User size={22} />
              </Link>

              <button
                onClick={handleLogout}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer'
                }}
              >
                <LogOut size={22} />
              </button>
            </>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;