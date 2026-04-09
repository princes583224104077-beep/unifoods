const express = require('express');
const router = express.Router();
const { getFoods, getFoodById, getAIPicks, getTrendingFoods } = require('../controllers/foodController');

// @route   GET /api/food
// @desc    Get all foods (search/filter capable)
// @access  Public
router.get('/', getFoods);

// @route   GET /api/food/trending
// @desc    Get trending foods
// @access  Public
router.get('/trending', getTrendingFoods);

// @route   GET /api/food/ai-picks
// @desc    Get personalized foods
// @access  Public (Simulated to represent authorized request)
router.get('/ai-picks', getAIPicks);

// @route   GET /api/food/:id
// @desc    Get a single food item
// @access  Public
router.get('/:id', getFoodById);

module.exports = router;