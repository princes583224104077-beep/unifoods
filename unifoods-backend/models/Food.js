const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  cuisine: { type: String, required: true },
  rating: { type: Number, default: 4.5 },
  image: { type: String, required: true },
  isVeg: { type: Boolean, default: false },
}, {
  timestamps: true
});

module.exports = mongoose.model('Food', foodSchema);