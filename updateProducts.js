const fs = require('fs');

const subcategories = [
  { c: 'electronics', s: 'Audio' }, { c: 'electronics', s: 'Wearables' }, { c: 'electronics', s: 'Computers' },
  { c: 'electronics', s: 'Cameras' }, { c: 'electronics', s: 'Gaming' }, { c: 'electronics', s: 'Audio' },
  { c: 'fashion', s: 'Men\'s Outerwear' }, { c: 'fashion', s: 'Women\'s Dresses' }, { c: 'fashion', s: 'Activewear' },
  { c: 'jewelry', s: 'Watches' }, { c: 'jewelry', s: 'Necklaces' }, { c: 'home', s: 'Furniture' },
  { c: 'home', s: 'Lighting' }, { c: 'beauty', s: 'Skincare' }, { c: 'sports', s: 'Fitness' }
];

let newProducts = [];
for (let i = 1; i <= 100; i++) {
  const catSet = subcategories[i % subcategories.length];
  
  // Create dynamic prices
  const price = parseFloat(((Math.random() * 200) + 20).toFixed(2));
  // 70% chance to have an original price for discount badge
  const hasDiscount = Math.random() > 0.3;
  const originalPrice = hasDiscount ? parseFloat((price + (Math.random() * 50) + 10).toFixed(2)) : null;
  
  // 40% chance of having a badge
  const badges = ["Trending", "New Arrival", "Best Seller", "Premium", "Sale", "Must Have"];
  const badge = Math.random() > 0.6 ? badges[Math.floor(Math.random() * badges.length)] : "";

  // The image URL: using loremflickr ensuring a nice specific image matching category
  const query = encodeURIComponent(catSet.s.replace(/[^a-zA-Z]/g, '') + ',product');
  const image = `https://loremflickr.com/400/400/${query}?lock=${i}`;

  newProducts.push({
    id: i,
    title: `${catSet.s.split(' ')[0]} Premium Edition ${i}`,
    price: price,
    originalPrice: originalPrice,
    description: `High-quality premium ${catSet.s.toLowerCase()} designed for modern lifestyles. Built with professional grade materials, unparalleled performance, and sleek aesthetics. Upgrade your daily routine with this masterpiece.`,
    category: catSet.c,
    subcategory: catSet.s,
    image: image,
    rating: {
      rate: parseFloat(((Math.random() * 1) + 4).toFixed(1)), // 4.0 to 5.0
      count: Math.floor(Math.random() * 1500) + 50
    },
    stock: Math.floor(Math.random() * 100) + 5,
    badge: badge,
    brand: `Brand${Math.floor(Math.random() * 20) + 1}X`
  });
}

const serverPath = './server.js';
let content = fs.readFileSync(serverPath, 'utf-8');

// Regex replace the products array
const regex = /const products = \[[\s\S]*?\];(\r?\n\r?\n\/\/ User storage)/;

// Convert products array to nice string
const productsString = "const products = [\n" + newProducts.map(p => `  ${JSON.stringify(p)}`).join(",\n") + "\n];$1";

content = content.replace(regex, productsString);

fs.writeFileSync(serverPath, content, 'utf-8');
console.log("Successfully updated server.js with 100 robust products!");
