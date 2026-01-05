import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../api/axios';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const { data } = await axios.get('/products?sort=rating');
      setFeaturedProducts(data.slice(0, 4));
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { name: 'Food', icon: '🍖', color: '#d2916e', link: '/products?category=food' },
    { name: 'Toys', icon: '🎾', color: '#8bac88', link: '/products?category=toys' },
    { name: 'Accessories', icon: '🎀', color: '#e8a87c', link: '/products?category=accessories' },
    { name: 'Healthcare', icon: '�<', color: '#e07a5f', link: '/products?category=healthcare' },
    { name: 'Grooming', icon: '✂️', color: '#c17d5a', link: '/products?category=grooming' }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Amazing quality products! My dog absolutely loves the treats we ordered. Fast shipping and great customer service.',
      avatar: '👩'
    },
    {
      name: 'Mike Chen',
      rating: 5,
      text: 'Best pet shop online! The variety is incredible and prices are very reasonable. Highly recommend!',
      avatar: '👨'
    },
    {
      name: 'Emily Davis',
      rating: 5,
      text: 'My cats are so happy with their new toys and scratching post. Will definitely order again!',
      avatar: '👩‍🦰'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Your pet,<br />
            <span className="hero-highlight">our priority</span>
          </h1>
          <div className="hero-buttons">
            <Link to="/products" className="btn-primary">Learn more</Link>
            <Link to="/contact" className="btn-secondary">Make a reservation</Link>
          </div>
          <div className="hero-info">
            <p className="hero-service">Dog walking & Pet Sitting Services</p>
            <p className="hero-location">Throughout New York City</p>
            <div className="hero-rating">
              <span className="rating-icon">⭐</span>
              <span className="rating-text">4.9 Top reviews</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-pets">
            <div className="pet-image main-pet">
              <span className="pet-emoji">🐕</span>
            </div>
            <div className="pet-image side-pet">
              <span className="pet-emoji">🐈</span>
            </div>
          </div>
          <div className="hero-decorations">
            <div className="decoration yellow-accent accent-1"></div>
            <div className="decoration yellow-accent accent-2"></div>
            <div className="decoration paw-print paw-1">🐾</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="feature">
          <span className="icon">🐕</span>
          <h3>For Dogs</h3>
          <p>Premium food, toys, and accessories</p>
        </div>
        <div className="feature">
          <span className="icon">🐈</span>
          <h3>For Cats</h3>
          <p>Everything your feline friend needs</p>
        </div>
        <div className="feature">
          <span className="icon">🐦</span>
          <h3>For Birds</h3>
          <p>Cages, food, and bird supplies</p>
        </div>
        <div className="feature">
          <span className="icon">🐠</span>
          <h3>For Fish</h3>
          <p>Aquariums and fish care products</p>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="categories-section">
        <h2>Shop by Category</h2>
        <div className="categories-grid">
          {categories.map((category, index) => (
            <Link 
              to={category.link} 
              key={index} 
              className="category-card"
              style={{ '--category-color': category.color }}
            >
              <span className="category-icon">{category.icon}</span>
              <h3>{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="section-header">
          <h2>Featured Products</h2>
          <Link to="/products" className="view-all">View All →</Link>
        </div>
        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <div className="featured-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <h2>Why Choose PetShop?</h2>
        <div className="benefits-grid">
          <div className="benefit">
            <span className="benefit-icon">🚚</span>
            <h3>Free Shipping</h3>
            <p>On orders over $50</p>
          </div>
          <div className="benefit">
            <span className="benefit-icon">💯</span>
            <h3>Quality Guaranteed</h3>
            <p>100% authentic products</p>
          </div>
          <div className="benefit">
            <span className="benefit-icon">🔒</span>
            <h3>Secure Payment</h3>
            <p>Safe & encrypted checkout</p>
          </div>
          <div className="benefit">
            <span className="benefit-icon">💬</span>
            <h3>24/7 Support</h3>
            <p>Always here to help</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <h2>What Our Customers Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-header">
                <span className="avatar">{testimonial.avatar}</span>
                <div>
                  <h4>{testimonial.name}</h4>
                  <div className="stars">{'⭐'.repeat(testimonial.rating)}</div>
                </div>
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <h2>Join Our Pet Lovers Community</h2>
          <p>Get exclusive deals, pet care tips, and new product updates</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
