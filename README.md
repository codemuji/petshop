# Pet Shop - Full Stack Application

A complete e-commerce pet shop application built with React, Node.js, Express, and MongoDB.

## Features

### Frontend (React)
- Product browsing with filters (category, pet type, search)
- Shopping cart functionality
- User authentication (login/register)
- Checkout process
- Order history
- Responsive design

### Backend (Node.js + Express)
- RESTful API
- JWT authentication
- MongoDB database
- User management
- Product management
- Order processing
- Admin routes

## Tech Stack

**Frontend:**
- React 19
- React Router DOM
- Axios
- Context API for state management
- CSS3

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB URI and JWT secret:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/petshop
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

5. Seed the database with sample data:
```bash
node seed.js
```

6. Start the server:
```bash
npm run dev
```

Server will run on http://localhost:5000

### Frontend Setup

1. Install dependencies (from root directory):
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

Frontend will run on http://localhost:5173

## Default Credentials

After seeding the database:

**Admin Account:**
- Email: admin@petshop.com
- Password: admin123

**User Account:**
- Email: user@example.com
- Password: user123

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user (protected)

### Products
- GET `/api/products` - Get all products (with filters)
- GET `/api/products/:id` - Get single product
- POST `/api/products` - Create product (admin only)
- PUT `/api/products/:id` - Update product (admin only)
- DELETE `/api/products/:id` - Delete product (admin only)

### Orders
- POST `/api/orders` - Create order (protected)
- GET `/api/orders/myorders` - Get user orders (protected)
- GET `/api/orders/:id` - Get order by ID (protected)
- GET `/api/orders` - Get all orders (admin only)
- PUT `/api/orders/:id/status` - Update order status (admin only)

## Project Structure

```
petshop/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   └── orders.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── seed.js
│   └── package.json
├── src/
│   ├── api/
│   │   └── axios.js
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ProductCard.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   └── Orders.jsx
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Features to Add (Future Enhancements)

- Product reviews and ratings
- Image upload for products
- Payment gateway integration
- Email notifications
- Admin dashboard
- Product search with autocomplete
- Wishlist functionality
- Order tracking
- Inventory management

## License

MIT
