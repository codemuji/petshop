import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SuccessModal.css';

const SuccessModal = ({ orderId, onClose }) => {
  const navigate = useNavigate();
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    // Generate confetti pieces
    const pieces = [];
    for (let i = 0; i < 50; i++) {
      pieces.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 2 + Math.random() * 2,
        color: ['#ffd93d', '#4a90e2', '#ff6b6b', '#51cf66', '#ff8c42'][Math.floor(Math.random() * 5)]
      });
    }
    setConfetti(pieces);

    // Auto close after 5 seconds
    const timer = setTimeout(() => {
      handleViewOrder();
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleViewOrder = () => {
    navigate(`/orders/${orderId}`);
    onClose();
  };

  const handleContinueShopping = () => {
    navigate('/products');
    onClose();
  };

  return (
    <div className="success-modal-overlay">
      {/* Confetti */}
      <div className="confetti-container">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className="confetti"
            style={{
              left: `${piece.left}%`,
              animationDelay: `${piece.delay}s`,
              animationDuration: `${piece.duration}s`,
              backgroundColor: piece.color
            }}
          />
        ))}
      </div>

      {/* Success Modal */}
      <div className="success-modal">
        <div className="success-icon-wrapper">
          <div className="success-icon">
            <div className="success-checkmark">✓</div>
          </div>
        </div>

        <h1 className="success-title">Order Placed Successfully!</h1>
        <p className="success-message">
          Thank you for your purchase! Your order has been confirmed and will be processed shortly.
        </p>

        <div className="order-info">
          <div className="info-item">
            <span className="info-label">Order ID:</span>
            <span className="info-value">#{orderId?.slice(-8)}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Status:</span>
            <span className="info-value status-pending">Pending</span>
          </div>
        </div>

        <div className="success-actions">
          <button onClick={handleViewOrder} className="btn-view-order">
            View Order Details
          </button>
          <button onClick={handleContinueShopping} className="btn-continue">
            Continue Shopping
          </button>
        </div>

        <p className="success-note">
          📧 A confirmation email has been sent to your inbox
        </p>
      </div>
    </div>
  );
};

export default SuccessModal;
