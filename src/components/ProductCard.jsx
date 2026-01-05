import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const getPetEmoji = (petType) => {
    const emojis = {
      dog: '🐕',
      cat: '🐈',
      bird: '🐦',
      fish: '🐠',
      'small-pets': '🐹',
      all: '🐾'
    };
    return emojis[petType] || '🐾';
  };

  return (
    <div className="product-card">
      <div className="card-corner-accent"></div>
      <div className="stock-badge">{product.stock} in stock</div>
      
      <div className="product-image">
        <div className="image-overlay">
          <span className="pet-badge">{getPetEmoji(product.petType)}</span>
        </div>
        <img src={product.image} alt={product.name} />
      </div>
      
      <div className="product-info">
        <div className="product-header">
          <div>
            <span className="product-brand">{product.brand}</span>
            <h3>{product.name}</h3>
          </div>
          <div className="price-tag">
            <span className="price-label">Price</span>
            <span className="product-price">${product.price}</span>
          </div>
        </div>
        
        <p className="product-description">{product.description}</p>
        
        <div className="product-meta">
          <span className="product-category">
            <span className="category-dot"></span>
            {product.category}
          </span>
          <div className="product-rating">
            <span className="stars">{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}</span>
            <span className="rating-text">{product.rating} ({product.numReviews})</span>
          </div>
        </div>
        
        <button 
          onClick={() => addToCart(product)}
          className="btn-add-cart"
          disabled={product.stock === 0}
        >
          <span className="btn-icon">🛒</span>
          <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
          <span className="btn-arrow">→</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
