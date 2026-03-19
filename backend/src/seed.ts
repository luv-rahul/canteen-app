import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Snack } from './models/Snack';
import { Student } from './models/Student';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/canteen_db';

const snacks = [
  { name: 'Samosa', price: 15, emoji: '🥟', category: 'Snack', ordersCount: 42 },
  { name: 'Burger', price: 60, emoji: '🍔', category: 'Meal', ordersCount: 38 },
  { name: 'French Fries', price: 40, emoji: '🍟', category: 'Snack', ordersCount: 55 },
  { name: 'Cold Drink', price: 25, emoji: '🥤', category: 'Beverage', ordersCount: 70 },
  { name: 'Pizza Slice', price: 50, emoji: '🍕', category: 'Meal', ordersCount: 30 },
  { name: 'Sandwich', price: 35, emoji: '🥪', category: 'Meal', ordersCount: 25 },
  { name: 'Idli', price: 20, emoji: '🍚', category: 'Snack', ordersCount: 18 },
  { name: 'Chai', price: 10, emoji: '☕', category: 'Beverage', ordersCount: 90 },
  { name: 'Cookie', price: 12, emoji: '🍪', category: 'Dessert', ordersCount: 20 },
  { name: 'Noodles', price: 45, emoji: '🍜', category: 'Meal', ordersCount: 33 },
];

const students = [
  { name: 'Aarav Sharma', referralCode: 'AAR9X2', totalSpent: 350 },
  { name: 'Priya Mehta', referralCode: 'PRI4K8', totalSpent: 220 },
  { name: 'Rohan Gupta', referralCode: 'ROH7M1', totalSpent: 480 },
  { name: 'Sneha Patel', referralCode: 'SNE2J5', totalSpent: 180 },
  { name: 'Arjun Singh', referralCode: 'ARJ3P6', totalSpent: 560 },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    await Snack.deleteMany({});
    await Student.deleteMany({});
    await Snack.insertMany(snacks);
    console.log('Snacks seeded');
    await Student.insertMany(students);
    console.log('Students seeded');
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Seed error:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
