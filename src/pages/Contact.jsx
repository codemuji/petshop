import { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send to backend
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>Get in Touch</h1>
        <p>We'd love to hear from you! Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <div className="info-card">
            <span className="info-icon">📍</span>
            <h3>Visit Us</h3>
            <p>123 Pet Street<br />Animal City, PC 12345</p>
          </div>

          <div className="info-card">
            <span className="info-icon">📞</span>
            <h3>Call Us</h3>
            <p>+1 (555) 123-4567<br />Mon-Fri: 9AM - 6PM</p>
          </div>

          <div className="info-card">
            <span className="info-icon">✉️</span>
            <h3>Email Us</h3>
            <p>support@petshop.com<br />info@petshop.com</p>
          </div>

          <div className="info-card">
            <span className="info-icon">🕐</span>
            <h3>Business Hours</h3>
            <p>Monday - Friday: 9AM - 6PM<br />Saturday: 10AM - 4PM<br />Sunday: Closed</p>
          </div>
        </div>

        <div className="contact-form-container">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Send us a Message</h2>
            
            {submitted && (
              <div className="success-message">
                ✓ Thank you! Your message has been sent successfully.
              </div>
            )}

            <div className="form-group">
              <label>Your Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                placeholder="John Doe"
              />
            </div>

            <div className="form-group">
              <label>Your Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                placeholder="john@example.com"
              />
            </div>

            <div className="form-group">
              <label>Subject *</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                required
                placeholder="How can we help?"
              />
            </div>

            <div className="form-group">
              <label>Message *</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows="6"
                placeholder="Tell us more about your inquiry..."
              />
            </div>

            <button type="submit" className="btn-submit">
              Send Message
            </button>
          </form>
        </div>
      </div>

      <div className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h3>🚚 What is your shipping policy?</h3>
            <p>We offer free shipping on orders over $50. Standard shipping takes 3-5 business days.</p>
          </div>
          <div className="faq-item">
            <h3>↩️ What is your return policy?</h3>
            <p>We accept returns within 30 days of purchase. Items must be unused and in original packaging.</p>
          </div>
          <div className="faq-item">
            <h3>💳 What payment methods do you accept?</h3>
            <p>We accept all major credit cards, PayPal, and cash on delivery.</p>
          </div>
          <div className="faq-item">
            <h3>📦 How can I track my order?</h3>
            <p>Once shipped, you'll receive a tracking number via email to monitor your delivery.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
