const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true }, // Keeping frontend compatibility
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Simple plaintext for demo scope, bcrypt in prod
  role: { type: String, default: 'user' },
  avatar: { type: String, default: '' },
  joinDate: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
