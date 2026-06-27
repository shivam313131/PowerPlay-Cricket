require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');

const products = [
  {
    title: "MRF Genius Grand Edition English Willow",
    brand: "MRF",
    category: "English Willow Bats",
    price: 450.00,
    oldPrice: 500.00,
    rating: 5,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: "In Stock",
    badge: "Best Seller"
  },
  {
    title: "Kookaburra Kahuna Pro Players",
    brand: "Kookaburra",
    category: "English Willow Bats",
    price: 420.00,
    oldPrice: 480.00,
    rating: 4.8,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: "In Stock",
    badge: "New"
  },
  {
    title: "SG Player Edition Batting Gloves",
    brand: "SG",
    category: "Batting Gloves",
    price: 85.00,
    oldPrice: 100.00,
    rating: 4.5,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: "Low Stock",
    badge: "-15%"
  },
  {
    title: "SS Ton Gladiator Kashmir Willow",
    brand: "SS",
    category: "Kashmir Willow Bats",
    price: 65.00,
    oldPrice: 80.00,
    rating: 4.2,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1624526267942-ab0f0b22a84d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: "In Stock",
    badge: ""
  },
  {
    title: "Gray-Nicolls Legend Helmet",
    brand: "Gray-Nicolls",
    category: "Helmets",
    price: 120.00,
    oldPrice: 150.00,
    rating: 4.9,
    reviews: 75,
    image: "https://images.unsplash.com/photo-1587384474964-3a05ce1ae7bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: "In Stock",
    badge: "Premium"
  },
  {
    title: "Adidas Howzat Spike Cricket Shoes",
    brand: "Adidas",
    category: "Cricket Shoes",
    price: 110.00,
    oldPrice: 130.00,
    rating: 4.7,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: "In Stock",
    badge: "Trending"
  },
  {
    title: "DSC Krunch The Bull 314",
    brand: "DSC",
    category: "English Willow Bats",
    price: 380.00,
    oldPrice: 400.00,
    rating: 4.6,
    reviews: 88,
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: "In Stock",
    badge: ""
  },
  {
    title: "Spartan MS Dhoni Edition Pads",
    brand: "Spartan",
    category: "Batting Pads",
    price: 95.00,
    oldPrice: 115.00,
    rating: 4.8,
    reviews: 112,
    image: "https://images.unsplash.com/photo-1589801258579-18e091f4ca26?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stock: "In Stock",
    badge: "Limited"
  }
];

const importData = async () => {
  try {
    await connectDB();

    await Product.deleteMany();
    
    await Product.insertMany(products);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
