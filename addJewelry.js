const fs = require('fs');

const serverPath = './server.js';
let content = fs.readFileSync(serverPath, 'utf-8');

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

// Determine highest ID to continue from there
const idMatches = [...content.matchAll(/id:\s*(\d+)/g)];
let highestId = 0;
idMatches.forEach(m => {
  const num = parseInt(m[1]);
  if (num > highestId) highestId = num;
});

const mappedJewelry = newJewelry.map((j, i) => {
  const currentId = highestId + 1 + i;
  const price = parseFloat(((Math.random() * 80) + 15).toFixed(2));
  const hasDiscount = Math.random() > 0.4;
  const originalPrice = hasDiscount ? parseFloat((price + (Math.random() * 30) + 5).toFixed(2)) : null;
  const imageParam = encodeURIComponent(j.sub + ',jewelry,girl');
  
  return {
    id: currentId,
    title: j.title,
    price: price,
    originalPrice: originalPrice,
    description: j.desc,
    category: "jewelry",
    subcategory: j.sub,
    image: `https://loremflickr.com/400/400/${imageParam}?lock=${currentId + 500}`, // high lock so it's unique
    rating: {
      rate: parseFloat(((Math.random() * 0.5) + 4.5).toFixed(1)), // Highly rated jewelry
      count: Math.floor(Math.random() * 800) + 120
    },
    stock: Math.floor(Math.random() * 50) + 10,
    badge: hasDiscount ? "Sale" : "Trending",
    brand: "GlowGirls"
  };
});

const jewelryString = mappedJewelry.map(p => `  ${JSON.stringify(p)}`).join(",\n");

// Replace the end of the products array
content = content.replace(/\n];(\r?\n\r?\n\/\/ User storage)/, ",\n" + jewelryString + "\n];$1");

fs.writeFileSync(serverPath, content, 'utf-8');
console.log(`Successfully added ${newJewelry.length} beautiful jewelry items!`);
