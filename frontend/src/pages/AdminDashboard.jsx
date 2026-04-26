import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [expandedOrder, setExpandedOrder] = useState(null);

  const [form, setForm] = useState({
    name: '',
    price: '',
    image: '',
    description: '',
    category: ''
  });

  const [editingId, setEditingId] = useState(null);

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    fetchProducts();
    fetchOrders();
  }, [user]);

  // ================= PRODUCTS =================

  const fetchProducts = async () => {
    const { data } = await axios.get('/api/products');
    setProducts(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(`/api/products/${editingId}`, form);
    } else {
      await axios.post('/api/products', form);
    }

    setForm({ name: '', price: '', image: '', description: '', category: '' });
    setEditingId(null);
    fetchProducts();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await axios.delete(`/api/products/${id}`);
    fetchProducts();
  };

  const handleEdit = (product) => {
    setForm(product);
    setEditingId(product.id);
  };

  // ================= ORDERS =================

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('/api/orders');
      setOrders(data);
    } catch (err) {
      console.error('Error fetching orders', err);
    }
  };

  const markShipped = async (id) => {
    try {
      await axios.put(`/api/orders/${id}/shipped`);
      fetchOrders();
    } catch (err) {
      alert('Failed to update order');
    }
  };

  // ================= STATS =================

  const totalRevenue = orders.reduce(
    (sum, o) => sum + Number(o.total_price || 0),
    0
  );

  return (
    <div style={{ padding: '40px' }}>
      <h2>Admin Dashboard</h2>

      {/* ================= STATS ================= */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        <div style={{ background: '#fff', padding: '20px' }}>
          <h4>Total Orders</h4>
          <h2>{orders.length}</h2>
        </div>

        <div style={{ background: '#fff', padding: '20px' }}>
          <h4>Total Revenue</h4>
          <h2>${totalRevenue.toFixed(2)}</h2>
        </div>

        <div style={{ background: '#fff', padding: '20px' }}>
          <h4>Products</h4>
          <h2>{products.length}</h2>
        </div>
      </div>

      {/* ================= PRODUCT FORM ================= */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
        <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

        <button type="submit">
          {editingId ? 'Update Product' : 'Add Product'}
        </button>
      </form>

      {/* ================= PRODUCTS TABLE ================= */}
      <h3>Products</h3>
      <table style={{ width: '100%', background: '#fff', marginBottom: '40px' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>${p.price}</td>
              <td>{p.category}</td>
              <td>
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= ORDERS TABLE ================= */}
      <h3>Orders</h3>
      <table style={{ width: '100%', background: '#fff' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Total</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((o) => (
            <>
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.user_name}</td>
                <td>${o.total_price}</td>
                <td>{o.status}</td>
                <td>
                  {o.status === 'pending' && (
                    <button onClick={() => markShipped(o.id)}>
                      Mark Shipped
                    </button>
                  )}
                  <button onClick={() =>
                    setExpandedOrder(expandedOrder === o.id ? null : o.id)
                  }>
                    View
                  </button>
                </td>
              </tr>

              {/* ORDER ITEMS */}
              {expandedOrder === o.id && (
                <tr>
                  <td colSpan="5">
                    {o.items?.map((item, i) => (
                      <div key={i} style={{
                        display: 'flex',
                        justifyContent: 'space-between'
                      }}>
                        <span>{item.name} × {item.quantity}</span>
                        <span>${item.price}</span>
                      </div>
                    ))}
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default AdminDashboard;