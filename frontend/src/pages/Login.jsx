import { useState, useContext } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // ✅ get user data from login
      const userData = await login(email, password);

      // ✅ ROLE BASED REDIRECT (IMPORTANT)
      if (userData.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }

    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div className="form-container" style={{ width: '100%', maxWidth: '400px', margin: 'auto' }}>
        
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>
          Sign In
        </h2>

        {location.state?.message && (
          <p style={{
            color: 'green',
            background: '#e6ffe6',
            padding: '10px',
            borderRadius: '6px',
            textAlign: 'center',
            marginBottom: '15px'
          }}>
            {location.state.message}
          </p>
        )}

        {error && (
          <p style={{
            color: 'red',
            background: '#ffe6e6',
            padding: '10px',
            borderRadius: '6px',
            textAlign: 'center',
            marginBottom: '15px'
          }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '10px' }}
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Login'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          New Customer?{' '}
          <Link to="/register" style={{ color: '#ff9900' }}>
            Register Here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;