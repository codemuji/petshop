import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from '../api/axios';
import './OrderDetail.css';

const OrderDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/orders/${id}`);
      setOrder(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load order');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#f4e4c1',
      processing: '#c8e6f5',
      shipped: '#d4e7d4',
      delivered: '#8bac88',
      cancelled: '#e07a5f'
    };
    return colors[status] || '#f5ebe0';
  };

  if (loading) {
    return <div className="loading">Loading order details...</div>;
  }

  if (error) {
    return (
      <div className="order-detail-page">
        <div className="error-message">{error}</div>
        <button onClick={() => navigate('/orders')} className="btn-back">
          ← Back to Orders
        </button>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="order-detail-page">
        <div className="error-message">Order not found</div>
        <button onClick={() => navigate('/orders')} className="btn-back">
          ← Back to Orders
        </button>
      </div>
    );
  }

  return (
    <div className="order-detail-page">
      <div className="order-detail-header">
        <button onClick={() => navigate(-1)} className="btn-back">
          ← Back
        </button>
        <h1>Order Details</h1>
      </div>

      <div className="order-detail-container">
        {/* Order Summary Card */}
        <div className="detail-card">
          <div className="card-header">
            <h2>Order Summary</h2>
            <span 
              className="status-badge"
              style={{ background: getStatusColor(order.status) }}
            >
              {order.status}
            </span>
          </div>
          <div className="card-content">
            <div className="info-row">
              <span className="label">Order ID:</span>
              <span className="value">#{order._id.slice(-8)}</span>
            </div>
            <div className="info-row">
              <span className="label">Order Date:</span>
              <span className="value">{new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="info-row">
              <span className="label">Payment Method:</span>
              <span className="value">{order.paymentMethod}</span>
            </div>
            <div className="info-row">
              <span className="label">Payment Status:</span>
              <span className="value">{order.isPaid ? '✓ Paid' : '⏳ Pending'}</span>
            </div>
            {order.isDelivered && (
              <div className="info-row">
                <span className="label">Delivered On:</span>
                <span className="value">{new Date(order.deliveredAt).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>

        {/* Customer Info (Admin only) */}
        {user?.role === 'admin' && order.user && (
          <div className="detail-card">
            <div className="card-header">
              <h2>Customer Information</h2>
            </div>
            <div className="card-content">
              <div className="info-row">
                <span className="label">Name:</span>
                <span className="value">{order.user.name}</span>
              </div>
              <div className="info-row">
                <span className="label">Email:</span>
                <span className="value">{order.user.email}</span>
              </div>
            </div>
          </div>
        )}

        {/* Shipping Address */}
        <div className="detail-card">
          <div className="card-header">
            <h2>Shipping Address</h2>
          </div>
          <div className="card-content">
            <p className="address-text">
              {order.shippingAddress.street}<br />
              {order.shippingAddress.city}, {order.shippingAddress.state}<br />
              {order.shippingAddress.zipCode}<br />
              {order.shippingAddress.country}
            </p>
          </div>
        </div>

        {/* Order Items */}
        <div className="detail-card full-width">
          <div className="card-header">
            <h2>Order Items</h2>
          </div>
          <div className="card-content">
            <div className="items-list">
              {order.items.map((item, index) => (
                <div key={index} className="order-item">
                  <div className="item-image">
                    {item.product?.image ? (
                      <img src={item.product.image} alt={item.product?.name || 'Product'} />
                    ) : (
                      <span className="placeholder-icon">📦</span>
                    )}
                  </div>
                  <div className="item-details">
                    <h3>{item.product?.name || 'Product'}</h3>
                    <p className="item-meta">
                      Quantity: {item.quantity} × ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="item-total">
                    ${(item.quantity * item.price).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="order-totals">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>${order.totalPrice.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Shipping:</span>
                <span>$10.00</span>
              </div>
              <div className="total-row grand-total">
                <span>Total:</span>
                <span>${(order.totalPrice + 10).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Order Timeline */}
        <div className="detail-card full-width">
          <div className="card-header">
            <h2>Order Timeline</h2>
          </div>
          <div className="card-content">
            <div className="timeline">
              <div className={`timeline-item ${order.status !== 'cancelled' ? 'completed' : ''}`}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>Order Placed</h4>
                  <p>{new Date(order.createdAt).toLocaleString()}</p>
                </div>
              </div>
              
              {order.status !== 'cancelled' && (
                <>
                  <div className={`timeline-item ${['processing', 'shipped', 'delivered'].includes(order.status) ? 'completed' : ''}`}>
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>Processing</h4>
                      <p>{['processing', 'shipped', 'delivered'].includes(order.status) ? 'Order is being prepared' : 'Pending'}</p>
                    </div>
                  </div>

                  <div className={`timeline-item ${['shipped', 'delivered'].includes(order.status) ? 'completed' : ''}`}>
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>Shipped</h4>
                      <p>{['shipped', 'delivered'].includes(order.status) ? 'Order has been shipped' : 'Pending'}</p>
                    </div>
                  </div>

                  <div className={`timeline-item ${order.status === 'delivered' ? 'completed' : ''}`}>
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>Delivered</h4>
                      <p>{order.isDelivered ? new Date(order.deliveredAt).toLocaleString() : 'Pending'}</p>
                    </div>
                  </div>
                </>
              )}

              {order.status === 'cancelled' && (
                <div className="timeline-item completed cancelled">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h4>Cancelled</h4>
                    <p>Order was cancelled</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
