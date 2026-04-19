const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true }, // Keeping frontend compatibility
  title: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  description: { type: String },
  category: { type: String, required: true },
  subcategory: { type: String },
  image: { type: String },
  rating: {
    rate: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  },
  stock: { type: Number, default: 0 },
  badge: { type: String },
  brand: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
