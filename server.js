require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const mongoose = require('mongoose');

const Product = require('./models/Product');
const User = require('./models/User');
const Order = require('./models/Order');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/dvento')
  .then(() => console.log('✅ MongoDB connection established successfully'))
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    console.error('   Please ensure your MONGO_URI in .env is correct and your cluster is active.');
  });

// ============================
// API ROUTES
// ============================

// --- Products ---
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, minRating, sort, limit, page } = req.query;
    let query = {};

    if (category) query.category = category;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (minPrice || maxPrice) query.price = {};
    if (minPrice) query.price.$gte = parseFloat(minPrice);
    if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    
    if (minRating) query['rating.rate'] = { $gte: parseFloat(minRating) };

    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 100;
    const skip = (pageNum - 1) * limitNum;

    // Sorting
    let sortObj = {};
    if (sort === 'price-asc') sortObj.price = 1;
    else if (sort === 'price-desc') sortObj.price = -1;
    else if (sort === 'rating') sortObj['rating.rate'] = -1;
    else if (sort === 'newest') sortObj.id = -1;
    else if (sort === 'popular') sortObj['rating.count'] = -1;

    const [products, total] = await Promise.all([
      Product.find(query).sort(sortObj).skip(skip).limit(limitNum),
      Product.countDocuments(query)
    ]);

    res.json({ products, total, page: pageNum, pages: Math.ceil(total / limitNum) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findOne({ id: parseInt(req.params.id) });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    
    const related = await Product.find({ category: product.category, id: { $ne: product.id } }).limit(4);
    res.json({ product, related });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Product.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 }, subcategories: { $addToSet: "$subcategory" } } },
      { $project: { name: "$_id", count: 1, subcategories: 1, _id: 0 } },
      { $sort: { name: 1 } }
    ]);
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/brands', async (req, res) => {
  try {
    const brands = await Product.distinct('brand');
    res.json(brands.filter(Boolean).sort());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Auth ---
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password }).lean();
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    delete user.password;
    res.json({ user, token: 'dvento-token-' + user.id + '-' + Date.now() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ error: 'Email already exists' });
    
    const lastUser = await User.findOne().sort({ id: -1 });
    const nextId = lastUser ? lastUser.id + 1 : 1;
    
    const newUser = await User.create({
      id: nextId, name, email, password, role: 'user', avatar: '', joinDate: new Date().toISOString().split('T')[0]
    });
    
    const userData = newUser.toObject();
    delete userData.password;
    res.json({ user: userData, token: 'dvento-token-' + newUser.id + '-' + Date.now() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Orders ---
app.get('/api/orders', async (req, res) => {
  try {
    const { userId } = req.query;
    let query = {};
    if (userId) query.userId = parseInt(userId);
    
    const orders = await Order.find(query).lean();
    // Populate products for each item manually (simpler due to Custom ID schema)
    for (let order of orders) {
      for (let item of order.items) {
        item.product = await Product.findOne({ id: item.productId });
      }
    }
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const { userId, items, address } = req.body;
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const lastOrder = await Order.findOne().sort({ createdAt: -1 });
    let nextIdNum = 10001;
    if (lastOrder && lastOrder.id && lastOrder.id.includes('-')) {
      nextIdNum = parseInt(lastOrder.id.split('-')[1]) + 1;
    }

    const order = await Order.create({
      id: 'ORD-' + nextIdNum,
      userId: parseInt(userId),
      items,
      total: parseFloat(total.toFixed(2)),
      status: 'processing',
      date: new Date().toISOString().split('T')[0],
      address
    });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Admin Stats ---
app.get('/api/admin/stats', async (req, res) => {
  try {
    const [totalProducts, totalOrders, totalUsers, revenueAggr, catAggr, recentOrders] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      User.countDocuments(),
      Order.aggregate([{ $group: { _id: null, total: { $sum: "$total" } } }]),
      Product.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }]),
      Order.find().sort({ createdAt: -1 }).limit(5)
    ]);

    const categoryStats = {};
    catAggr.forEach(c => categoryStats[c._id] = c.count);

    res.json({
      totalProducts,
      totalOrders,
      totalUsers,
      totalRevenue: revenueAggr[0] ? parseFloat(revenueAggr[0].total.toFixed(2)) : 0,
      categoryStats,
      recentOrders
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Search suggestions ---
app.get('/api/search/suggestions', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 2) return res.json([]);
    const query = q.toLowerCase();
    
    const suggestions = await Product.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { brand: { $regex: query, $options: 'i' } }
      ]
    }).limit(6).select('id title price image category');
    
    res.json(suggestions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Serve frontend pages
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/:page', (req, res) => {
  const filePath = path.join(__dirname, 'public', req.params.page);
  if (require('fs').existsSync(filePath)) {
    res.sendFile(filePath);
  } else if (require('fs').existsSync(filePath + '.html')) {
    res.sendFile(filePath + '.html');
  } else {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  }
});

app.listen(PORT, () => {
  console.log('\\n🛍️  DVENTO E-Commerce Server Running!');
  console.log('📍 http://localhost:' + PORT + '\\n');
});
