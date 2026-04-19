const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  productId: { type: Number, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true }
});

const addressSchema = new mongoose.Schema({
  name: String,
  street: String,
  city: String,
  state: String,
  zip: String
});

const orderSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // Keeping frontend ORD-XXXXX format
  userId: { type: Number, required: true },
  items: [orderItemSchema],
  total: { type: Number, required: true },
  status: { type: String, default: 'processing' },
  date: { type: String },
  address: addressSchema
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
