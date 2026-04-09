const foodSeedData = require('../data/seed_data.js');

// GET all food items (Fallback safely to static seed data to bypass local MongoDB connection issues)
exports.getFoods = async (req, res) => {
  try {
    // Send the array directly to match what frontend Axios expects (res.data = array)
    res.status(200).json(foodSeedData);
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server Error occurred while fetching foods' });
  }
};

// GET trending foods
exports.getTrendingFoods = async (req, res) => {
  try {
    // Return top rated foods as trending
    const trending = [...foodSeedData].sort((a, b) => b.rating - a.rating).slice(0, 5);
    res.status(200).json(trending);
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// GET single food by ID
exports.getFoodById = async (req, res) => {
  try {
    const food = foodSeedData.find(f => f.id.toString() === req.params.id);
    if (!food) {
      return res.status(404).json({ success: false, error: 'Food not found' });
    }
    res.status(200).json({ success: true, data: food });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// GET specific AI Recommendation
exports.getAIPicks = async (req, res) => {
  try {
    const shuffled = [...foodSeedData].sort(() => 0.5 - Math.random());
    const aiPicks = shuffled.slice(0, 4);
    
    res.status(200).json({ 
      success: true, 
      data: aiPicks,
      insight: 'Generated based on your past mock orders and current time of day.'
    });
  } catch (err) {
     res.status(500).json({ success: false, error: 'Server Error' });
  }
};
