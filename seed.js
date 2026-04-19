/* ========================================
   DVENTO - Database Seeder Script
   Run: node seed.js
   ======================================== */

require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');

const products = [
  { title:"Sony WH-1000XM5 Premium Headphones", description:"Industry-leading noise cancellation with exceptional sound quality. 30-hour battery life with quick charging.", price:349.99, originalPrice:399.99, image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop", category:"electronics", subcategory:"Audio", brand:"Sony", stock:45, badge:"Best Seller", rating:{rate:4.8,count:1250} },
  { title:"Apple MacBook Pro 16\" M3 Max", description:"Supercharged by M3 Max chip. Up to 128GB unified memory. Stunning Liquid Retina XDR display.", price:1299.99, originalPrice:1499.99, image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop", category:"electronics", subcategory:"Laptops", brand:"Apple", stock:25, badge:"Premium", rating:{rate:4.9,count:890} },
  { title:"Samsung Galaxy S24 Ultra 256GB", description:"Built with titanium. Groundbreaking AI features. 200MP camera with enhanced Nightography.", price:899.99, originalPrice:1199.99, image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop", category:"electronics", subcategory:"Smartphones", brand:"Samsung", stock:60, badge:"Trending", rating:{rate:4.7,count:2100} },
  { title:"iPad Pro 12.9\" M2 Chip 512GB", description:"Supercharged by M2 chip. Next-level Apple Pencil hover experience. Pro cameras with LiDAR Scanner.", price:799.99, originalPrice:1099.99, image:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop", category:"electronics", subcategory:"Tablets", brand:"Apple", stock:38, badge:"New", rating:{rate:4.8,count:760} },
  { title:"Sony PlayStation 5 Digital Edition", description:"Experience lightning-fast loading. Deeper immersion with haptic feedback, adaptive triggers and 3D Audio.", price:449.99, originalPrice:499.99, image:"https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop", category:"electronics", subcategory:"Gaming", brand:"Sony", stock:18, badge:"Sale", rating:{rate:4.9,count:3400} },
  { title:"LG C3 65\" OLED 4K Smart TV", description:"Self-lit OLED pixels create infinite contrast. α9 Gen6 AI Processor 4K delivers stunning picture quality.", price:1499.99, originalPrice:1799.99, image:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop", category:"electronics", subcategory:"TV", brand:"LG", stock:12, badge:"Premium", rating:{rate:4.6,count:540} },
  { title:"Premium Italian Leather Jacket", description:"Handcrafted from the finest Italian lambskin leather. Silk-lined interior with YKK premium zippers.", price:499.99, originalPrice:699.99, image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop", category:"fashion", subcategory:"Outerwear", brand:"Milano Luxe", stock:20, badge:"Luxury", rating:{rate:4.7,count:340} },
  { title:"Designer Silk Evening Dress", description:"Flowing pure silk with hand-sewn crystal embellishments. Perfect for galas and special occasions.", price:299.99, originalPrice:449.99, image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=300&fit=crop", category:"fashion", subcategory:"Dresses", brand:"Elegance Co", stock:15, badge:"New", rating:{rate:4.8,count:180} },
  { title:"Cashmere Blend Overcoat", description:"Luxuriously soft cashmere-wool blend in classic camel tone. Double-breasted design with notch lapels.", price:389.99, originalPrice:550.00, image:"https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=300&fit=crop", category:"fashion", subcategory:"Outerwear", brand:"Heritage", stock:22, badge:"Trending", rating:{rate:4.5,count:290} },
  { title:"Slim Fit Premium Denim Jeans", description:"Japanese selvedge denim with premium indigo dye. Comfort stretch technology.", price:89.99, originalPrice:129.99, image:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop", category:"fashion", subcategory:"Bottoms", brand:"Denim Studio", stock:85, badge:"Best Seller", rating:{rate:4.4,count:1560} },
  { title:"Handwoven Linen Summer Shirt", description:"Breathable 100% linen with a relaxed fit. Mother-of-pearl buttons.", price:79.99, originalPrice:110.00, image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=300&fit=crop", category:"fashion", subcategory:"Tops", brand:"Coastal Living", stock:55, badge:"", rating:{rate:4.3,count:420} },
  { title:"Italian Wool Tailored Suit", description:"Made from Super 150s Italian wool. Full canvas construction with hand-stitched details.", price:799.99, originalPrice:1100.00, image:"https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=300&fit=crop", category:"fashion", subcategory:"Suits", brand:"Savile & Co", stock:10, badge:"Premium", rating:{rate:4.9,count:150} },
  { title:"18K Gold Diamond Pendant Necklace", description:"Stunning 18K yellow gold pendant set with a 0.75ct brilliant-cut diamond. Certificate included.", price:1299.99, originalPrice:1799.99, image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=300&fit=crop", category:"jewelry", subcategory:"Necklaces", brand:"Eternia", stock:8, badge:"Luxury", rating:{rate:4.9,count:95} },
  { title:"Platinum Sapphire Engagement Ring", description:"A breathtaking 1.5ct Ceylon sapphire surrounded by a halo of diamonds, set in platinum.", price:2499.99, originalPrice:3200.00, image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=300&fit=crop", category:"jewelry", subcategory:"Rings", brand:"Royal Gems", stock:5, badge:"Premium", rating:{rate:5.0,count:42} },
  { title:"Rose Gold Pearl Drop Earrings", description:"Elegant freshwater pearl drops suspended from 14K rose gold hooks.", price:189.99, originalPrice:249.99, image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=300&fit=crop", category:"jewelry", subcategory:"Earrings", brand:"Pearl House", stock:30, badge:"New", rating:{rate:4.6,count:210} },
  { title:"Sterling Silver Charm Bracelet", description:"Handcrafted 925 sterling silver bracelet with 5 exclusive charms.", price:119.99, originalPrice:159.99, image:"https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&h=300&fit=crop", category:"jewelry", subcategory:"Bracelets", brand:"Silver Lining", stock:42, badge:"Trending", rating:{rate:4.5,count:380} },
  { title:"Luxury Diamond Tennis Bracelet", description:"7-inch tennis bracelet featuring 3ct total weight of VS clarity diamonds in 14K white gold.", price:3499.99, originalPrice:4500.00, image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=300&fit=crop", category:"jewelry", subcategory:"Bracelets", brand:"Diamond Elite", stock:4, badge:"Luxury", rating:{rate:4.9,count:28} },
  { title:"Vintage Emerald Statement Ring", description:"A stunning 2ct natural emerald with diamond accents in an Art Deco 18K gold setting.", price:1899.99, originalPrice:2400.00, image:"https://images.unsplash.com/photo-1603561596112-0a132b757442?w=400&h=300&fit=crop", category:"jewelry", subcategory:"Rings", brand:"Heritage Gems", stock:6, badge:"Premium", rating:{rate:4.8,count:55} },
  { title:"Scandinavian Modern Sofa Set", description:"Minimalist 3-seater sofa in premium bouclé fabric. Solid oak legs with brass accents.", price:1199.99, originalPrice:1599.99, image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop", category:"home", subcategory:"Furniture", brand:"Nordic Home", stock:8, badge:"Premium", rating:{rate:4.7,count:190} },
  { title:"Artisan Ceramic Vase Collection", description:"Set of 3 handmade ceramic vases in earth tones. Perfect for dried flowers.", price:89.99, originalPrice:129.99, image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400&h=300&fit=crop", category:"home", subcategory:"Decor", brand:"Terra Studio", stock:35, badge:"New", rating:{rate:4.4,count:240} },
  { title:"Egyptian Cotton Luxury Bedding Set", description:"1000-thread-count Egyptian cotton sheet set with duvet cover. King size.", price:249.99, originalPrice:349.99, image:"https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop", category:"home", subcategory:"Bedding", brand:"Slumber Co", stock:28, badge:"Best Seller", rating:{rate:4.8,count:620} },
  { title:"Smart Indoor Herb Garden Kit", description:"LED-powered hydroponic garden for growing 6 herbs simultaneously.", price:129.99, originalPrice:169.99, image:"https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop", category:"home", subcategory:"Kitchen", brand:"GreenTech", stock:40, badge:"Trending", rating:{rate:4.3,count:310} },
  { title:"Handwoven Moroccan Area Rug", description:"Authentic Berber wool rug with geometric patterns. 8x10 feet.", price:599.99, originalPrice:899.99, image:"https://images.unsplash.com/photo-1600166898405-da9535204843?w=400&h=300&fit=crop", category:"home", subcategory:"Rugs", brand:"Atlas Weave", stock:12, badge:"Sale", rating:{rate:4.6,count:145} },
  { title:"Smart Aromatherapy Diffuser", description:"Bluetooth-enabled essential oil diffuser with RGB mood lighting. 500ml tank.", price:49.99, originalPrice:79.99, image:"https://images.unsplash.com/photo-1602928321679-560bb453f190?w=400&h=300&fit=crop", category:"home", subcategory:"Wellness", brand:"AuraLux", stock:65, badge:"", rating:{rate:4.2,count:890} },
  { title:"La Mer Crème de la Mer Moisturizer", description:"The legendary moisturizing cream with Miracle Broth™. Luxury skincare.", price:199.99, originalPrice:350.00, image:"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=300&fit=crop", category:"beauty", subcategory:"Skincare", brand:"La Mer", stock:20, badge:"Luxury", rating:{rate:4.8,count:580} },
  { title:"Dyson Airwrap Complete Styler", description:"Engineered for multiple hair types. Curl, wave, smooth and dry with no extreme heat.", price:499.99, originalPrice:599.99, image:"https://images.unsplash.com/photo-1522338242992-e1a54571a3f4?w=400&h=300&fit=crop", category:"beauty", subcategory:"Hair Tools", brand:"Dyson", stock:15, badge:"Best Seller", rating:{rate:4.7,count:1890} },
  { title:"Charlotte Tilbury Pillow Talk Set", description:"Iconic Pillow Talk lip and cheek set in the universally flattering nude-pink shade.", price:69.99, originalPrice:89.99, image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=300&fit=crop", category:"beauty", subcategory:"Makeup", brand:"Charlotte Tilbury", stock:50, badge:"Trending", rating:{rate:4.6,count:2340} },
  { title:"Advanced Retinol Serum 2.5%", description:"Clinical-strength retinol serum with hyaluronic acid and vitamin E.", price:39.99, originalPrice:59.99, image:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=300&fit=crop", category:"beauty", subcategory:"Skincare", brand:"SkinScience", stock:70, badge:"", rating:{rate:4.4,count:1120} },
  { title:"Tom Ford Black Orchid Eau de Parfum", description:"A luxurious and sensual fragrance of rich dark accords and black orchids.", price:149.99, originalPrice:189.99, image:"https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=300&fit=crop", category:"beauty", subcategory:"Fragrance", brand:"Tom Ford", stock:32, badge:"Premium", rating:{rate:4.7,count:670} },
  { title:"LED Face Mask Anti-Aging Device", description:"7-color LED therapy mask for skin rejuvenation. FDA-cleared.", price:159.99, originalPrice:229.99, image:"https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=300&fit=crop", category:"beauty", subcategory:"Devices", brand:"GlowPro", stock:25, badge:"New", rating:{rate:4.3,count:450} },
  { title:"Nike Air Zoom Pegasus 40", description:"Responsive ZoomX foam provides incredible energy return. Breathable Flyknit upper.", price:129.99, originalPrice:159.99, image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop", category:"sports", subcategory:"Footwear", brand:"Nike", stock:75, badge:"Best Seller", rating:{rate:4.6,count:3200} },
  { title:"Garmin Fenix 7X Solar GPS Watch", description:"Multi-sport GPS watch with solar charging. Topo maps and up to 37 days battery.", price:599.99, originalPrice:799.99, image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop", category:"sports", subcategory:"Wearables", brand:"Garmin", stock:20, badge:"Premium", rating:{rate:4.8,count:890} },
  { title:"Premium Yoga Mat & Block Set", description:"Extra-thick 6mm natural rubber yoga mat with alignment lines. Includes 2 cork blocks.", price:69.99, originalPrice:99.99, image:"https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop", category:"sports", subcategory:"Yoga", brand:"ZenFlow", stock:55, badge:"", rating:{rate:4.5,count:780} },
  { title:"Wilson Pro Staff Tennis Racquet", description:"Professional-grade tennis racquet with Countervail technology. 97 sq in head.", price:249.99, originalPrice:329.99, image:"https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=400&h=300&fit=crop", category:"sports", subcategory:"Tennis", brand:"Wilson", stock:18, badge:"New", rating:{rate:4.7,count:340} },
  { title:"Osprey Atmos AG 65L Backpack", description:"Anti-Gravity suspension system for unparalleled comfort. Rain cover included.", price:279.99, originalPrice:340.00, image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop", category:"sports", subcategory:"Bags", brand:"Osprey", stock:22, badge:"Trending", rating:{rate:4.8,count:560} },
  { title:"Adjustable Dumbbell Set 5-52.5 lbs", description:"Quick-change weight system replaces 15 sets of dumbbells. Includes stand.", price:349.99, originalPrice:449.99, image:"https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop", category:"sports", subcategory:"Weights", brand:"PowerBlock", stock:14, badge:"Sale", rating:{rate:4.5,count:920} },
  { title:"Atomic Habits by James Clear", description:"An easy & proven way to build good habits & break bad ones. 10 million copies sold.", price:16.99, originalPrice:24.99, image:"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop", category:"books", subcategory:"Self-Help", brand:"Penguin", stock:200, badge:"Best Seller", rating:{rate:4.8,count:12500} },
  { title:"The Art of War - Leather Bound", description:"Sun Tzu's timeless masterpiece in a premium leather-bound collector's edition.", price:49.99, originalPrice:69.99, image:"https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=300&fit=crop", category:"books", subcategory:"Classics", brand:"Collectors Library", stock:30, badge:"Premium", rating:{rate:4.7,count:890} },
  { title:"Sapiens: A Brief History of Humankind", description:"Dr. Yuval Noah Harari explores the ways in which biology and history defined us.", price:14.99, originalPrice:22.99, image:"https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=300&fit=crop", category:"books", subcategory:"Non-Fiction", brand:"Harper", stock:150, badge:"Trending", rating:{rate:4.6,count:8900} },
  { title:"Complete JavaScript Course Bundle", description:"From zero to hero. 68 hours of video, 85 coding challenges, and 12 real-world projects.", price:29.99, originalPrice:89.99, image:"https://images.unsplash.com/photo-1515879218367-8466d910auj2?w=400&h=300&fit=crop", category:"books", subcategory:"Courses", brand:"CodeMaster", stock:999, badge:"Sale", rating:{rate:4.5,count:4500} },
  { title:"Mindfulness Meditation Guide", description:"A comprehensive guide to meditation and mindfulness. Includes guided audio sessions.", price:19.99, originalPrice:29.99, image:"https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400&h=300&fit=crop", category:"books", subcategory:"Wellness", brand:"Inner Peace", stock:80, badge:"", rating:{rate:4.4,count:670} },
  { title:"Photography Masterclass Bundle", description:"Professional photography course: portrait, landscape, and product. 120+ lessons.", price:39.99, originalPrice:79.99, image:"https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=400&h=300&fit=crop", category:"books", subcategory:"Photography", brand:"LensPro", stock:999, badge:"New", rating:{rate:4.6,count:2100} },
  { title:"Ray-Ban Aviator Classic Sunglasses", description:"Iconic aviator shape with crystal green lenses. Gold-tone metal frame. UV400.", price:159.99, originalPrice:199.99, image:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop", category:"accessories", subcategory:"Eyewear", brand:"Ray-Ban", stock:45, badge:"Best Seller", rating:{rate:4.7,count:5600} },
  { title:"Montblanc Meisterstück Pen", description:"Iconic Montblanc fountain pen in precious resin with gold-coated fittings. 14K nib.", price:599.99, originalPrice:750.00, image:"https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400&h=300&fit=crop", category:"accessories", subcategory:"Writing", brand:"Montblanc", stock:12, badge:"Luxury", rating:{rate:4.9,count:320} },
  { title:"Swiss Automatic Chronograph Watch", description:"Stainless steel case with sapphire crystal. Swiss ETA 2824 movement. 100m water resist.", price:899.99, originalPrice:1200.00, image:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=300&fit=crop", category:"accessories", subcategory:"Watches", brand:"Helvetica Time", stock:8, badge:"Premium", rating:{rate:4.8,count:210} },
  { title:"Designer Leather Tote Bag", description:"Full-grain Italian leather tote with suede lining. Spacious interior. Handcrafted.", price:299.99, originalPrice:450.00, image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=300&fit=crop", category:"accessories", subcategory:"Bags", brand:"Artisan Leather", stock:18, badge:"Trending", rating:{rate:4.6,count:490} },
  { title:"Silk Pocket Square Collection", description:"Set of 5 premium silk pocket squares in assorted patterns. Hand-rolled edges.", price:59.99, originalPrice:89.99, image:"https://images.unsplash.com/photo-1589756823695-278bc923a84d?w=400&h=300&fit=crop", category:"accessories", subcategory:"Fashion", brand:"Sartorial", stock:40, badge:"", rating:{rate:4.4,count:280} },
  { title:"Carbon Fiber RFID Blocking Wallet", description:"Ultra-slim carbon fiber wallet with RFID blocking. Holds 12 cards. Minimalist.", price:49.99, originalPrice:79.99, image:"https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=300&fit=crop", category:"accessories", subcategory:"Wallets", brand:"TechCarry", stock:90, badge:"Sale", rating:{rate:4.5,count:1450} }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/dvento');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Seed products
    const insertedProducts = await Product.insertMany(products);
    console.log(`📦 Inserted ${insertedProducts.length} products`);

    // Seed admin user
    await User.create({
      name: 'Admin User',
      email: 'admin@dvento.com',
      password: 'admin123',
      role: 'admin',
      provider: 'local'
    });

    // Seed demo user
    await User.create({
      name: 'Demo User',
      email: 'demo@dvento.com',
      password: 'demo123',
      role: 'user',
      provider: 'local'
    });

    console.log('👥 Created admin and demo users');
    console.log('\n✅ Database seeded successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('   Admin: admin@dvento.com / admin123');
    console.log('   Demo:  demo@dvento.com / demo123');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
}

seed();
