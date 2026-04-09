const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Food = require('./models/Food');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/unifoods";

const foodSeedData = require('./data/seed_data.js');

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('🔗 Connected to MongoDB...');
    console.log('🧹 Clearing existing Food data...');
    await Food.deleteMany();
    
    console.log('🌱 Seeding exquisite new multi-cuisine foods...');
    await Food.insertMany(foodSeedData);
    
    console.log('✅ Seeding completed! Exiting process.');
    process.exit();
  })
  .catch((err) => {
    console.error('❌ Database connection error:', err);
    process.exit(1);
  });
