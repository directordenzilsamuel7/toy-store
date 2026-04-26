import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Package, ChevronDown, ChevronUp } from 'lucide-react';
import { io } from 'socket.io-client'; // ✅ NEW

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // 🔥 CONNECT SOCKET
  useEffect(() => {
    const socket = io('http://localhost:5001');

    socket.on('orderShipped', (data) => {
      // only notify correct user
      if (data.userId === user?.id) {
        alert('🚚 Your order has been shipped!');
        fetchOrders(); // auto refresh
      }
    });

    return () => socket.disconnect();
  }, [user]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchOrders();
  }, [user, navigate]);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('/api/orders/myorders');
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
    setLoading(false);
  };

  // CANCEL
  const handleCancel = async (id) => {
    try {
      await axios.put(`/api/orders/${id}/cancel`);
      fetchOrders();
    } catch (err) {
      alert(err.response?.data?.message || 'Cancel failed');
    }
  };

  // DELETE (ADMIN)
  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/orders/${id}`);
      fetchOrders();
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const statusColor = (status) => {
    switch (status) {
      case 'shipped': return { background: '#007bff', color: 'white' };
      case 'completed': return { background: 'green', color: 'white' };
      case 'cancelled': return { background: 'red', color: 'white' };
      default: return { background: '#ffc107', color: '#000' };
    }
  };

  if (loading) return <div className="container">Loading orders...</div>;

  return (
    <div className="container" style={{ padding: '40px 0', maxWidth: '900px' }}>
      <h2 style={{ marginBottom: '20px' }}>
        <Package /> My Orders
      </h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} style={{
            background: '#fff',
            padding: '20px',
            marginBottom: '15px',
            borderRadius: '8px'
          }}>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap'
            }}>
              <div># {order.id}</div>
              <div>{new Date(order.created_at).toLocaleDateString()}</div>
              <div>${Number(order.total_price).toFixed(2)}</div>

              <span style={{
                ...statusColor(order.status),
                padding: '5px 10px',
                borderRadius: '10px'
              }}>
                {order.status}
              </span>

              <button onClick={() =>
                setExpandedOrder(expandedOrder === order.id ? null : order.id)
              }>
                {expandedOrder === order.id ? <ChevronUp /> : <ChevronDown />}
              </button>
            </div>

            <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>

              {order.status === 'pending' && (
                <button
                  onClick={() => handleCancel(order.id)}
                  style={{
                    background: 'orange',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Cancel Order
                </button>
              )}

              {user?.role === 'admin' && (
                <button
                  onClick={() => handleDelete(order.id)}
                  style={{
                    background: 'red',
                    color: 'white',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              )}

            </div>

            {expandedOrder === order.id && order.items && (
              <div style={{ marginTop: '15px' }}>
                {order.items.map((item, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    justifyContent: 'space-between'
                  }}>
                    <span>{item.name} × {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            )}

          </div>
        ))
      )}
    </div>
  );
};

export default OrderHistory;