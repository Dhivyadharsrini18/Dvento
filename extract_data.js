require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const Product = require('./models/Product');

async function extract() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const products = await Product.find({}, { _id: 0, __v: 0, createdAt: 0, updatedAt: 0 }).lean();
        
        let fileContent = `// Automatically generated static data for GitHub Pages
const STATIC_PRODUCTS = ${JSON.stringify(products, null, 2)};
`;
        fs.writeFileSync('./github-pages-version/js/data.js', fileContent);
        console.log("Successfully extracted " + products.length + " products to data.js");
        process.exit(0);
    } catch(err) {
        console.error(err);
        process.exit(1);
    }
}
extract();
