import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Product from './models/Product.js';

dotenv.config();

const newProduct = {
  name: 'Eyanur',
  description: 'Web developer for dogs',
  price: 19.99,
  category: 'healthcare',
  petType: 'dog',
  stock: 200,
  brand: 'HealthyPaws',
  rating: 4.6,
  numReviews: 300
};

const addProduct = async () => {
  try {
    await connectDB();
    
    // Check if product already exists
    const exists = await Product.findOne({ name: newProduct.name });
    
    if (exists) {
      console.log('Product already exists!');
      process.exit();
    }
    
    // Add new product
    await Product.create(newProduct);
    
    console.log('Product added successfully!');
    process.exit();
  } catch (error) {
    console.error('Error adding product:', error);
    process.exit(1);
  }
};

addProduct();
