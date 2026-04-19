import os

filepath = r"c:\Users\HP\OneDrive\Desktop\DBMS new\js\mock-data.js"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

new_products = '''  { id: 803, title: "Carbon Fiber RFID Blocking Wallet", description: "Ultra-slim wallet with RFID blocking. Holds 12 cards.", price: 49.99, originalPrice: 79.99, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=300&fit=crop", category: "accessories", subcategory: "Wallets", brand: "TechCarry", stock: 90, badge: "Sale", rating: { rate: 4.5, count: 1450 } },

  // --- Toys & Games ---
  { id: 901, title: "LEGO Star Wars Millennium Falcon", description: "Ultimate Collector Series building kit with 7,541 pieces.", price: 849.99, originalPrice: 899.99, image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&h=300&fit=crop", category: "toys", subcategory: "Building Sets", brand: "LEGO", stock: 15, badge: "Premium", rating: { rate: 4.9, count: 2150 } },
  { id: 902, title: "Nintendo Switch OLED Model", description: "7-inch OLED screen with vibrant colors and crisp contrast.", price: 349.99, originalPrice: 389.99, image: "https://images.unsplash.com/photo-1578303808168-3069b2b51ac2?w=400&h=300&fit=crop", category: "toys", subcategory: "Consoles", brand: "Nintendo", stock: 45, badge: "Best Seller", rating: { rate: 4.8, count: 3200 } },
  { id: 903, title: "DJI Mini 3 Pro Drone", description: "Lightweight drone with 4K video and obstacle sensing.", price: 759.99, originalPrice: 899.99, image: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=400&h=300&fit=crop", category: "toys", subcategory: "Drones", brand: "DJI", stock: 22, badge: "Trending", rating: { rate: 4.7, count: 890 } },
  { id: 904, title: "Remote Control High-Speed Off-Road Car", description: "Off-road 4WD RC car running up to 40mph. Dual batteries.", price: 129.99, originalPrice: 159.99, image: "https://images.unsplash.com/photo-1594895697686-276e0ca861e6?w=400&h=300&fit=crop", category: "toys", subcategory: "RC Vehicles", brand: "SpeedSter", stock: 65, badge: "Sale", rating: { rate: 4.5, count: 420 } },

  // --- Pets ---
  { id: 1001, title: "Smart Automatic Pet Feeder", description: "Wi-Fi enabled feeder with app control and 1080p camera.", price: 149.99, originalPrice: 189.99, image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop", category: "pets", subcategory: "Tech", brand: "PetSafe", stock: 35, badge: "Popular", rating: { rate: 4.6, count: 680 } },
  { id: 1002, title: "Orthopedic Memory Foam Dog Bed", description: "Soothing faux fur dog bed that relieves joint pain.", price: 89.99, originalPrice: 119.99, image: "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?w=400&h=300&fit=crop", category: "pets", subcategory: "Beds", brand: "PawsComfort", stock: 85, badge: "", rating: { rate: 4.8, count: 1200 } },
  { id: 1003, title: "Automated Self-Cleaning Litter Box", description: "Odor elimination and auto-clean sensory system.", price: 499.99, originalPrice: 599.99, image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400&h=300&fit=crop", category: "pets", subcategory: "Care", brand: "LitterRobot", stock: 12, badge: "Premium", rating: { rate: 4.5, count: 410 } },

  // --- Automotive ---
  { id: 1101, title: "Portable Air Compressor Tire Inflator", description: "12V DC digital tire pump with auto shut-off.", price: 45.99, originalPrice: 65.00, image: "https://images.unsplash.com/photo-1563200780-9286d5d5ae3e?w=400&h=300&fit=crop", category: "automotive", subcategory: "Tools", brand: "AstroAI", stock: 120, badge: "Best Seller", rating: { rate: 4.7, count: 3500 } },
  { id: 1102, title: "4K Front and Rear Dash Cam", description: "Built-in WiFi GPS, super night vision, and 24H parking monitor.", price: 159.99, originalPrice: 200.00, image: "https://images.unsplash.com/photo-1581457187121-6dd0fd1ca50d?w=400&h=300&fit=crop", category: "automotive", subcategory: "Electronics", brand: "Vantrue", stock: 55, badge: "New", rating: { rate: 4.6, count: 850 } },
  { id: 1103, title: "Premium Leather Car Seat Covers", description: "Universal fit full set, waterproof synthetic leather.", price: 219.99, originalPrice: 289.99, image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop", category: "automotive", subcategory: "Interior", brand: "Oasis", stock: 24, badge: "Sale", rating: { rate: 4.4, count: 620 } },

  // --- Groceries ---
  { id: 1201, title: "Organic Extra Virgin Olive Oil", description: "Cold-pressed authentic Italian olive oil, 1 Liter.", price: 29.99, originalPrice: 35.00, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=300&fit=crop", category: "groceries", subcategory: "Pantry", brand: "Tuscany Valley", stock: 150, badge: "", rating: { rate: 4.8, count: 960 } },
  { id: 1202, title: "Artisan Coffee Beans Variety Pack", description: "4-pack of globally sourced single origin whole beans.", price: 49.99, originalPrice: 59.99, image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=400&h=300&fit=crop", category: "groceries", subcategory: "Beverages", brand: "BeanCrafters", stock: 220, badge: "Popular", rating: { rate: 4.9, count: 1840 } },
  { id: 1203, title: "Premium Matcha Green Tea Powder", description: "Ceremonial grade matcha from Kyoto, Japan. 30g tin.", price: 34.99, originalPrice: 42.00, image: "https://images.unsplash.com/photo-1582793988951-9aed550c6d5d?w=400&h=300&fit=crop", category: "groceries", subcategory: "Beverages", brand: "ZenTea", stock: 85, badge: "Trending", rating: { rate: 4.7, count: 520 } },

  // --- Office & Workspace ---
  { id: 1301, title: "Ergonomic Mesh Office Chair", description: "Lumbar support, adjustable headrest and 3D armrests.", price: 249.99, originalPrice: 329.99, image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=400&h=300&fit=crop", category: "office", subcategory: "Furniture", brand: "ErgoPro", stock: 42, badge: "Best Seller", rating: { rate: 4.6, count: 2100 } },
  { id: 1302, title: "Motorized Standing Desk", description: "Programmable presets, dual-motor, solid wood top.", price: 499.99, originalPrice: 650.00, image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=300&fit=crop", category: "office", subcategory: "Furniture", brand: "FlexiSpot", stock: 18, badge: "Premium", rating: { rate: 4.8, count: 1450 } },
  { id: 1303, title: "Logitech MX Master 3S Mouse", description: "Advanced wireless mouse with 8K DPI any-surface tracking.", price: 99.99, originalPrice: 110.00, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=300&fit=crop", category: "office", subcategory: "Accessories", brand: "Logitech", stock: 95, badge: "Trending", rating: { rate: 4.9, count: 3200 } }
'''

original = '  { id: 803, title: "Carbon Fiber RFID Blocking Wallet", description: "Ultra-slim wallet with RFID blocking. Holds 12 cards.", price: 49.99, originalPrice: 79.99, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=300&fit=crop", category: "accessories", subcategory: "Wallets", brand: "TechCarry", stock: 90, badge: "Sale", rating: { rate: 4.5, count: 1450 } }'
if original in content:
    content = content.replace(original, new_products)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print('Products added successfully!')
else:
    print('Failed to find replace string')
