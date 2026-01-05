import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-logo">🐾 PetShop</h3>
          <p className="footer-description">
            Your one-stop shop for all your pet needs. Quality products, 
            affordable prices, and exceptional service.
          </p>
          <div className="social-links">
            <a href="#" className="social-icon">📘</a>
            <a href="#" className="social-icon">📷</a>
            <a href="#" className="social-icon">🐦</a>
            <a href="#" className="social-icon">▶️</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Shop</Link></li>
            <li><Link to="/products?category=food">Pet Food</Link></li>
            <li><Link to="/products?category=toys">Toys</Link></li>
            <li><Link to="/products?category=accessories">Accessories</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Customer Service</h4>
          <ul className="footer-links">
            <li><Link to="/contact">Contact Us</Link></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#shipping">Shipping Info</a></li>
            <li><a href="#returns">Returns & Refunds</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <ul className="footer-contact">
            <li>
              <span className="contact-icon">📍</span>
              123 Pet Street, Animal City, PC 12345
            </li>
            <li>
              <span className="contact-icon">📞</span>
              +1 (555) 123-4567
            </li>
            <li>
              <span className="contact-icon">✉️</span>
              support@petshop.com
            </li>
            <li>
              <span className="contact-icon">🕐</span>
              Mon-Fri: 9AM - 6PM
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Newsletter</h4>
          <p className="newsletter-text">Subscribe for exclusive deals and updates</p>
          <form className="footer-newsletter" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email" required />
            <button type="submit">Subscribe</button>
          </form>
          <div className="payment-methods">
            <span>💳</span>
            <span>🏦</span>
            <span>💰</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} PetShop. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#terms">Terms of Service</a>
          <span>•</span>
          <a href="#privacy">Privacy Policy</a>
          <span>•</span>
          <a href="#cookies">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
