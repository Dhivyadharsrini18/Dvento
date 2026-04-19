/* ========================================
   DVENTO - Express.js Backend Server
   MongoDB Atlas + Google OAuth2
   ======================================== */

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const session = require('express-session');
const path = require('path');

// Models
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

const app = express();
const PORT = process.env.PORT || 3000;

// ===== MIDDLEWARE =====
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Session for Passport
app.use(session({
  secret: process.env.SESSION_SECRET || 'dvento-session-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 } // 24 hours
}));

// Passport initialization
app.use(passport.initialize());
app.use(passport.session());

// Block sensitive files from being served
app.use((req, res, next) => {
  const blocked = ['.env', 'server.js', 'seed.js', 'package.json', 'package-lock.json'];
  const reqFile = path.basename(req.path);
  if (blocked.includes(reqFile) || req.path.startsWith('/models/') || req.path.startsWith('/node_modules/')) {
    return res.status(403).json({ error: 'Access denied' });
  }
  next();
});

// Serve static files from root directory
app.use(express.static(path.join(__dirname)));

// ===== MONGODB CONNECTION =====
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/dvento')
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch(err => console.error('❌ MongoDB connection error:', err.message));

// ===== PASSPORT - GOOGLE OAUTH2 =====
passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID || 'placeholder',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'placeholder',
    callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3000/auth/google/callback'
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      // Check if user already exists with this Google ID
      let user = await User.findOne({ googleId: profile.id });
      
      if (user) {
        return done(null, user);
      }

      // Check if user exists with same email
      user = await User.findOne({ email: profile.emails[0].value });
      if (user) {
        // Link Google account to existing user
        user.googleId = profile.id;
        user.avatar = profile.photos[0]?.value || '';
        user.provider = 'google';
        await user.save();
        return done(null, user);
      }

      // Create new user
      user = await User.create({
        name: profile.displayName,
        email: profile.emails[0].value,
        googleId: profile.id,
        avatar: profile.photos[0]?.value || '',
        provider: 'google',
        role: 'user'
      });
      
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }
));

// ===== JWT HELPER =====
function generateToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET || 'dvento-secret',
    { expiresIn: '7d' }
  );
}

// Auth middleware
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dvento-secret');
    req.userId = decoded.id;
    req.userRole = decoded.role;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// ==========================================
//   AUTH ROUTES
// ==========================================

// Local Signup
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already exists' });

    const user = await User.create({ name, email, password, provider: 'local' });
    const token = generateToken(user);

    res.status(201).json({ user: user.toSafeObject(), token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Local Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'Invalid email or password' });

    // If user signed up with Google, inform them
    if (user.provider === 'google' && !user.password) {
      return res.status(401).json({ error: 'This account uses Google Sign-In. Please sign in with Google.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid email or password' });

    const token = generateToken(user);
    res.json({ user: user.toSafeObject(), token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update user profile
app.put('/api/auth/user/:id', authMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true }
    );
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user.toSafeObject());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
//   GOOGLE OAUTH ROUTES
// ==========================================

// Step 1: Redirect to Google
app.get('/auth/google', passport.authenticate('google', {
  scope: ['profile', 'email']
}));

// Step 2: Google callback
app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login.html?error=google_failed' }),
  (req, res) => {
    // Generate JWT token for the authenticated user
    const token = generateToken(req.user);
    const userData = encodeURIComponent(JSON.stringify(req.user.toSafeObject()));
    
    // Redirect to frontend with token
    res.redirect(`/auth-success.html?token=${token}&user=${userData}`);
  }
);

// ==========================================
//   PRODUCT ROUTES
// ==========================================

// Get all products with filters
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, minRating, sort, limit, page } = req.query;
    
    let filter = {};
    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }
    if (minRating) filter['rating.rate'] = { $gte: parseFloat(minRating) };
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ];
    }

    let sortOption = {};
    if (sort === 'price-asc') sortOption = { price: 1 };
    else if (sort === 'price-desc') sortOption = { price: -1 };
    else if (sort === 'rating') sortOption = { 'rating.rate': -1 };
    else if (sort === 'newest') sortOption = { createdAt: -1 };
    else if (sort === 'popular') sortOption = { 'rating.count': -1 };
    else sortOption = { createdAt: -1 };

    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 48;
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(filter).sort(sortOption).skip(skip).limit(limitNum),
      Product.countDocuments(filter)
    ]);

    res.json({
      products,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    
    // Get related products (same category, different product)
    const related = await Product.find({
      category: product.category,
      _id: { $ne: product._id }
    }).limit(4);

    res.json({ product, related });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get categories
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Product.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 }, subcategories: { $addToSet: '$subcategory' } } },
      { $project: { name: '$_id', count: 1, subcategories: 1, _id: 0 } },
      { $sort: { name: 1 } }
    ]);
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get brands
app.get('/api/brands', async (req, res) => {
  try {
    const brands = await Product.distinct('brand');
    res.json(brands.filter(Boolean).sort());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Search suggestions
app.get('/api/search/suggestions', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 2) return res.json([]);
    
    const products = await Product.find({
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { brand: { $regex: q, $options: 'i' } }
      ]
    })
    .select('title price image category')
    .limit(6);

    res.json(products.map(p => ({
      id: p._id,
      title: p.title,
      price: p.price,
      image: p.image,
      category: p.category
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
//   ORDER ROUTES
// ==========================================

// Create order
app.post('/api/orders', async (req, res) => {
  try {
    const { userId, items, address } = req.body;
    
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const order = await Order.create({
      userId: userId || new mongoose.Types.ObjectId(),
      items: items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price
      })),
      total: parseFloat(total.toFixed(2)),
      address,
      status: 'processing'
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get orders (by userId or all)
app.get('/api/orders', async (req, res) => {
  try {
    const { userId } = req.query;
    let filter = {};
    if (userId) filter.userId = userId;

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .populate('items.productId');

    // Format response
    const formatted = orders.map(o => ({
      id: o._id,
      userId: o.userId,
      items: o.items.map(item => ({
        productId: item.productId?._id || item.productId,
        quantity: item.quantity,
        price: item.price,
        product: item.productId && item.productId.title ? {
          title: item.productId.title,
          image: item.productId.image,
          category: item.productId.category
        } : null
      })),
      total: o.total,
      status: o.status,
      date: o.date,
      address: o.address
    }));

    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update order status
app.put('/api/orders/:id/status', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
//   ADMIN ROUTES
// ==========================================

app.get('/api/admin/stats', async (req, res) => {
  try {
    const [totalProducts, totalOrders, totalUsers] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      User.countDocuments()
    ]);

    const categoryStats = await Product.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    const revenueResult = await Order.aggregate([
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    const catMap = {};
    categoryStats.forEach(c => catMap[c._id] = c.count);

    res.json({
      totalProducts,
      totalOrders,
      totalUsers,
      totalRevenue: revenueResult[0]?.total || 0,
      categoryStats: catMap
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
//   CATCH-ALL: Serve index.html
// ==========================================
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ===== START SERVER =====
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════════╗
  ║   🛍️  DVENTO E-Commerce Server          ║
  ║   Running on: http://localhost:${PORT}      ║
  ║   Database: MongoDB Atlas               ║
  ║   Google OAuth: Enabled                 ║
  ╚══════════════════════════════════════════╝
  `);
});
