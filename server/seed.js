import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Product from './models/Product.js';
import User from './models/User.js';

dotenv.config();

const sampleProducts = [
  {
    name: 'Premium Dog Food',
    description: 'High-quality nutrition for adult dogs',
    price: 49.99,
    category: 'food',
    petType: 'dog',
    stock: 100,
    brand: 'PetNutrition',
    rating: 4.5,
    numReviews: 120
  },
  {
    name: 'Cat Scratching Post',
    description: 'Durable scratching post with toys',
    price: 34.99,
    category: 'toys',
    petType: 'cat',
    stock: 50,
    brand: 'FelineFun',
    rating: 4.8,
    numReviews: 85
  },
  {
    name: 'Dog Collar & Leash Set',
    description: 'Adjustable collar with matching leash',
    price: 24.99,
    category: 'accessories',
    petType: 'dog',
    stock: 75,
    brand: 'PetGear',
    rating: 4.3,
    numReviews: 200
  },
  {
    name: 'Cat Litter Box',
    description: 'Self-cleaning automatic litter box',
    price: 89.99,
    category: 'accessories',
    petType: 'cat',
    stock: 30,
    brand: 'CleanPaws',
    rating: 4.6,
    numReviews: 150
  },
  {
    name: 'Bird Cage Large',
    description: 'Spacious cage for medium to large birds',
    price: 129.99,
    category: 'accessories',
    petType: 'bird',
    stock: 20,
    brand: 'BirdHaven',
    rating: 4.7,
    numReviews: 45
  },
  {
    name: 'Fish Tank Starter Kit',
    description: 'Complete 20-gallon aquarium setup',
    price: 159.99,
    category: 'accessories',
    petType: 'fish',
    stock: 15,
    brand: 'AquaLife',
    rating: 4.4,
    numReviews: 90
  },
  {
    name: 'Pet Grooming Kit',
    description: 'Professional grooming tools for all pets',
    price: 39.99,
    category: 'grooming',
    petType: 'all',
    stock: 60,
    brand: 'GroomPro',
    rating: 4.5,
    numReviews: 110
  },
  {
    name: 'Dog Dental Chews',
    description: 'Healthy dental treats for dogs',
    price: 19.99,
    category: 'healthcare',
    petType: 'dog',
    stock: 200,
    brand: 'HealthyPaws',
    rating: 4.6,
    numReviews: 300
  },
  {
    name: 'Eyanur',
    description: 'Web developer for dogs',
    price: 19.99,
    category: 'healthcare',
    petType: 'dog',
    stock: 200,
    brand: 'HealthyPaws',
    rating: 4.6,
    numReviews: 300
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany();

    // Create admin user
    await User.create({
      name: 'Admin User',
      email: 'admin@petshop.com',
      password: 'admin123',
      role: 'admin'
    });

    // Create sample user
    await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'user123',
      role: 'user'
    });

    // Insert products
    await Product.insertMany(sampleProducts);

    console.log('Database seeded successfully!');
    console.log('Admin: admin@petshop.com / admin123');
    console.log('User: user@example.com / user123');
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
