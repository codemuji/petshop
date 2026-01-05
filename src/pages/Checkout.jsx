import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { CartContext } from '../context/CartContext';
import SuccessModal from '../components/SuccessModal';
import './Checkout.css';

const Checkout = () => {
  const { cart, getTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    paymentMethod: 'card'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const orderData = {
        items: cart.map(item => ({
          product: item._id,
          quantity: item.quantity,
          price: item.price
        })),
        shippingAddress: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country
        },
        paymentMethod: formData.paymentMethod,
        totalPrice: getTotal() + 10
      };

      const { data } = await axios.post('/orders', orderData);
      setOrderId(data._id);
      clearCart();
      setShowSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Order failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="checkout-page">
        <h1>Checkout</h1>
        
        <form onSubmit={handleSubmit} className="checkout-form">
          {error && <div className="error">{error}</div>}
          
          <section>
            <h2>Shipping Address</h2>
            <input
              type="text"
              placeholder="Street Address"
              value={formData.street}
              onChange={(e) => setFormData({ ...formData, street: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="City"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="State"
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Zip Code"
              value={formData.zipCode}
              onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Country"
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              required
            />
          </section>

          <section>
            <h2>Payment Method</h2>
            <select
              value={formData.paymentMethod}
              onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
            >
              <option value="card">Credit/Debit Card</option>
              <option value="paypal">PayPal</option>
              <option value="cod">Cash on Delivery</option>
            </select>
          </section>

          <div className="order-summary">
            <h3>Order Total: ${(getTotal() + 10).toFixed(2)}</h3>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        </form>
      </div>

      {showSuccess && orderId && (
        <SuccessModal 
          orderId={orderId} 
          onClose={() => setShowSuccess(false)} 
        />
      )}
    </>
  );
};

export default Checkout;
