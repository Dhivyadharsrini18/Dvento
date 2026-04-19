const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number, min: 0 },
  image: { type: String, required: true },
  category: { type: String, required: true, lowercase: true, trim: true },
  subcategory: { type: String, default: '' },
  brand: { type: String, default: '' },
  stock: { type: Number, default: 100, min: 0 },
  badge: { type: String, default: '' },
  rating: {
    rate: { type: Number, default: 0, min: 0, max: 5 },
    count: { type: Number, default: 0, min: 0 }
  }
}, {
  timestamps: true
});

// Text index for search
productSchema.index({ title: 'text', description: 'text', brand: 'text', category: 'text' });

module.exports = mongoose.model('Product', productSchema);
