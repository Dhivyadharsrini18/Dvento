require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
const Order = require('./models/Order');

async function seedDatabase() {
  try {
    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to Atlas.');

    // Wipe existing
    await Product.deleteMany({});
    await User.deleteMany({});
    await Order.deleteMany({});
    console.log('Cleared existing collections.');

    // 1. Generate 112 Products
    const subcategories = [
      { c: "electronics", s: "Audio" }, { c: "electronics", s: "Wearables" }, { c: "electronics", s: "Computers" },
      { c: "electronics", s: "Cameras" }, { c: "electronics", s: "Gaming" }, { c: "electronics", s: "Audio" },
      { c: "fashion", s: "Men's Outerwear" }, { c: "fashion", s: "Women's Dresses" }, { c: "fashion", s: "Activewear" },
      { c: "jewelry", s: "Watches" }, { c: "jewelry", s: "Necklaces" }, { c: "home", s: "Furniture" },
      { c: "home", s: "Lighting" }, { c: "beauty", s: "Skincare" }, { c: "sports", s: "Fitness" }
    ];

    let newProducts = [];
    for (let i = 1; i <= 100; i++) {
        const catSet = subcategories[i % subcategories.length];
        const price = parseFloat(((Math.random() * 200) + 20).toFixed(2));
        const hasDiscount = Math.random() > 0.3;
        const originalPrice = hasDiscount ? parseFloat((price + (Math.random() * 50) + 10).toFixed(2)) : null;
        const badges = ["Trending", "New Arrival", "Best Seller", "Premium", "Sale", "Must Have"];
        const badge = Math.random() > 0.6 ? badges[Math.floor(Math.random() * badges.length)] : "";
        const query = encodeURIComponent(catSet.s.replace(/[^a-zA-Z]/g, '') + ',product');
        const image = 'https://loremflickr.com/400/400/' + query + '?lock=' + i;

        newProducts.push({
            id: i,
            title: catSet.s.split(' ')[0] + ' Premium Edition ' + i,
            price: price,
            originalPrice: originalPrice,
            description: 'High-quality premium ' + catSet.s.toLowerCase() + ' designed for modern lifestyles. Built with professional grade materials, unparalleled performance, and sleek aesthetics. Upgrade your daily routine with this masterpiece.',
            category: catSet.c,
            subcategory: catSet.s,
            image: image,
            rating: { rate: parseFloat(((Math.random() * 1) + 4).toFixed(1)), count: Math.floor(Math.random() * 1500) + 50 },
            stock: Math.floor(Math.random() * 100) + 5,
            badge: badge,
            brand: 'Brand' + (Math.floor(Math.random() * 20) + 1) + 'X'
        });
    }

    const newJewelry = [
      { title: "Diamond Accent Heart Pendant", desc: "Elegant sterling silver heart pendant featuring a sparkling diamond accent. A perfect gift for girls.", sub: "Necklaces" },
      { title: "Rose Gold Charm Bracelet", desc: "Trendy rose gold plated bracelet with delicate charms including stars, hearts, and moons.", sub: "Bracelets" },
      { title: "Crystal Butterfly Earrings", desc: "Dazzling butterfly stud earrings encrusted with Swarovski crystals. Hypoallergenic and safe for sensitive ears.", sub: "Earrings" },
      { title: "Birthstone Promise Ring", desc: "Beautiful customizable promise ring featuring a radiant cut birthstone in a 14k gold band.", sub: "Rings" },
      { title: "Pearl Drop Choker", desc: "Vintage-inspired velvet choker with a single lustrous freshwater pearl drop. Very popular for evening wear.", sub: "Necklaces" },
      { title: "Sterling Silver Infinity Anklet", desc: "Minimalist infinity symbol anklet made of premium 925 sterling silver. Perfect for summer.", sub: "Bracelets" },
      { title: "Princess Tiara Ring", desc: "Fairy-tale inspired tiara ring featuring intricate cubic zirconia detailing. Fit for a princess.", sub: "Rings" },
      { title: "Enamel Floral Hoop Earrings", desc: "Vibrant and youthful hoop earrings decorated with delicate hand-painted enamel flowers.", sub: "Earrings" },
      { title: "Gold Plated Name Necklace", desc: "Personalized script name necklace in 18k gold plating. A timeless classic for young women.", sub: "Necklaces" },
      { title: "Moonstone Boho Ring", desc: "Bohemian style statement ring featuring a mesmerizing, iridescent genuine moonstone.", sub: "Rings" },
      { title: "Opal Teardrop Dangle Earrings", desc: "Elegant teardrop earrings showcasing fiery synthetic opals that catch light beautifully from every angle.", sub: "Earrings" },
      { title: "Layered Chain Bracelet Set", desc: "Set of three trendy layered chains, including a paperclip chain, snake chain, and classic link bracelet.", sub: "Bracelets" }
    ];

    newJewelry.forEach((j, i) => {
        const currentId = 101 + i;
        const price = parseFloat(((Math.random() * 80) + 15).toFixed(2));
        const hasDiscount = Math.random() > 0.4;
        const originalPrice = hasDiscount ? parseFloat((price + (Math.random() * 30) + 5).toFixed(2)) : null;
        const imageParam = encodeURIComponent(j.sub + ',jewelry,girl');
        newProducts.push({
            id: currentId,
            title: j.title,
            price: price,
            originalPrice: originalPrice,
            description: j.desc,
            category: "jewelry",
            subcategory: j.sub,
            image: 'https://loremflickr.com/400/400/' + imageParam + '?lock=' + (currentId + 500),
            rating: { rate: parseFloat(((Math.random() * 0.5) + 4.5).toFixed(1)), count: Math.floor(Math.random() * 800) + 120 },
            stock: Math.floor(Math.random() * 50) + 10,
            badge: hasDiscount ? "Sale" : "Trending",
            brand: "GlowGirls"
        });
    });

    await Product.insertMany(newProducts);
    console.log("Inserted " + newProducts.length + " products.");

    // 2. Generate Mock Users
    const users = [
      { id: 1, name: "Admin User", email: "admin@dvento.com", password: "admin123", role: "admin", avatar: "", joinDate: "2025-01-15" },
      { id: 2, name: "Demo User", email: "demo@dvento.com", password: "demo123", role: "user", avatar: "", joinDate: "2025-06-20" },
      { id: 3, name: "Dhivya", email: "dharsrinidhivya@gmail.com", password: "password123", role: "admin", avatar: "", joinDate: "2026-04-19" }
    ];
    await User.insertMany(users);
    console.log("Inserted " + users.length + " users.");

    // 3. Generate Mock Orders
    const orders = [
      { id: "ORD-10001", userId: 2, items: [{ productId: 1, quantity: 1, price: 54.91 }, { productId: 5, quantity: 2, price: 49.99 }], total: 154.89, status: "delivered", date: "2025-12-15", address: { name: "Demo User", street: "123 Main St", city: "New York", state: "NY", zip: "10001" } },
      { id: "ORD-10002", userId: 2, items: [{ productId: 13, quantity: 1, price: 44.99 }], total: 44.99, status: "shipped", date: "2026-01-20", address: { name: "Demo User", street: "123 Main St", city: "New York", state: "NY", zip: "10001" } },
      { id: "ORD-10003", userId: 2, items: [{ productId: 23, quantity: 1, price: 89.99 }, { productId: 26, quantity: 1, price: 14.99 }], total: 104.98, status: "processing", date: "2026-04-10", address: { name: "Demo User", street: "123 Main St", city: "New York", state: "NY", zip: "10001" } }
    ];
    await Order.insertMany(orders);
    console.log("Inserted " + orders.length + " orders.");

    console.log("🎉 Database seeding completed successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding Error:", error);
    process.exit(1);
  }
}

seedDatabase();
