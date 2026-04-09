const express = require('express');
const jwt = require('jsonwebtoken');
const Review = require('../models/Review');
const Food = require('../models/Food');

const router = express.Router();

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ error: 'Access denied' });
  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ error: 'Invalid token' });
  }
};

// Add review
router.post('/', verifyToken, async (req, res) => {
  try {
    const { foodId, rating, comment } = req.body;
    const review = new Review({ user: req.user.id, food: foodId, rating, comment });
    await review.save();
    // Update food rating
    const food = await Food.findById(foodId);
    food.reviews.push(review._id);
    const reviews = await Review.find({ food: foodId });
    food.rating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    await food.save();
    res.status(201).json(review);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get reviews for food
router.get('/:foodId', async (req, res) => {
  try {
    const reviews = await Review.find({ food: req.params.foodId }).populate('user', 'name');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;