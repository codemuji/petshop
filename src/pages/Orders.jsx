import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../api/axios';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('/orders/myorders');
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: { bg: '#fff3cd', text: '#856404', icon: '⏳' },
      processing: { bg: '#cfe2ff', text: '#084298', icon: '📦' },
      shipped: { bg: '#d1e7dd', text: '#0f5132', icon: '🚚' },
      delivered: { bg: '#d1e7dd', text: '#0f5132', icon: '✅' },
      cancelled: { bg: '#f8d7da', text: '#842029', icon: '❌' }
    };
    return colors[status] || colors.pending;
  };

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter);

  if (loading) return <div className="loading">Loading orders...</div>;

  if (orders.length === 0) {
    return (
      <div className="orders-page">
        <div className="orders-empty">
          <div className="empty-icon">📦</div>
          <h2>No orders yet</h2>
          <p>Start shopping and your orders will appear here</p>
          <Link to="/products" className="btn-primary">Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-header">
        <div>
          <h1>My Orders</h1>
          <p className="orders-subtitle">Track and manage your orders</p>
        </div>
        <div className="orders-stats">
          <div className="stat-box">
            <span className="stat-number">{orders.length}</span>
            <span className="stat-label">Total Orders</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">
              {orders.filter(o => o.status === 'delivered').length}
            </span>
            <span className="stat-label">Delivered</span>
          </div>
        </div>
      </div>

      <div className="orders-filters">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All Orders ({orders.length})
        </button>
        <button 
          className={filter === 'pending' ? 'active' : ''}
          onClick={() => setFilter('pending')}
        >
          Pending ({orders.filter(o => o.status === 'pending').length})
        </button>
        <button 
          className={filter === 'processing' ? 'active' : ''}
          onClick={() => setFilter('processing')}
        >
          Processing ({orders.filter(o => o.status === 'processing').length})
        </button>
        <button 
          className={filter === 'shipped' ? 'active' : ''}
          onClick={() => setFilter('shipped')}
        >
          Shipped ({orders.filter(o => o.status === 'shipped').length})
        </button>
        <button 
          className={filter === 'delivered' ? 'active' : ''}
          onClick={() => setFilter('delivered')}
        >
          Delivered ({orders.filter(o => o.status === 'delivered').length})
        </button>
      </div>

      <div className="orders-list">
        {filteredOrders.map(order => {
          const statusInfo = getStatusColor(order.status);
          return (
            <div key={order._id} className="order-card">
              <div className="order-card-header">
                <div className="order-id-section">
                  <span className="order-id">Order #{order._id.slice(-8)}</span>
                  <span className="order-date">
                    {new Date(order.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <span 
                  className="order-status"
                  style={{ 
                    background: statusInfo.bg, 
                    color: statusInfo.text 
                  }}
                >
                  <span className="status-icon">{statusInfo.icon}</span>
                  {order.status}
                </span>
              </div>

              <div className="order-card-body">
                <div className="order-items-preview">
                  <div className="items-count">
                    <span className="count-badge">{order.items.length}</span>
                    <span className="count-text">
                      {order.items.length === 1 ? 'Item' : 'Items'}
                    </span>
                  </div>
                  <div className="items-list-preview">
                    {order.items.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="item-preview">
                        {item.product?.name || 'Product'}
                        {idx < order.items.length - 1 && ', '}
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <span className="more-items">+{order.items.length - 3} more</span>
                    )}
                  </div>
                </div>

                <div className="order-info-grid">
                  <div className="info-item">
                    <span className="info-icon">💳</span>
                    <div className="info-content">
                      <span className="info-label">Payment</span>
                      <span className="info-value">{order.paymentMethod}</span>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">💰</span>
                    <div className="info-content">
                      <span className="info-label">Total</span>
                      <span className="info-value">${order.totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">📍</span>
                    <div className="info-content">
                      <span className="info-label">Delivery</span>
                      <span className="info-value">
                        {order.shippingAddress.city}, {order.shippingAddress.state}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-card-footer">
                <Link to={`/orders/${order._id}`} className="btn-view-details">
                  View Details →
                </Link>
                {order.status === 'delivered' && (
                  <button className="btn-reorder">
                    🔄 Reorder
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <div className="no-results">
          <p>No {filter} orders found</p>
        </div>
      )}
    </div>
  );
};

export default Orders;
