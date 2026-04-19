const fs = require('fs');

const dataFile = fs.readFileSync('./github-pages-version/js/data.js', 'utf-8');
const originalAppJs = fs.readFileSync('./github-pages-version/js/app.js', 'utf-8');

const staticRouter = `
// ----------------------------------------------------
// GITHUB PAGES STATIC ROUTER OVERRIDE
// ----------------------------------------------------
async function apiGet(url) {
    console.log("Static Router Intercept:", url);
    return new Promise((resolve) => {
        setTimeout(() => {
            // PRODUCTS LISTING
            if (url.startsWith('/api/products')) {
                // Parse params
                let search = ''; let category = ''; let limit = 100; let sort = ''; 
                let minPrice = 0; let maxPrice = 99999;
                
                try {
                    const qString = url.split('?')[1];
                    if (qString) {
                        const params = new URLSearchParams(qString);
                        search = params.get('search') || '';
                        category = params.get('category') || '';
                        sort = params.get('sort') || '';
                        if (params.get('limit')) limit = parseInt(params.get('limit'));
                        if (params.get('minPrice')) minPrice = parseFloat(params.get('minPrice'));
                        if (params.get('maxPrice')) maxPrice = parseFloat(params.get('maxPrice'));
                    }
                } catch(e) {}
                
                // If it's a specific product detail call like /api/products/12
                const segments = url.split('?')[0].split('/');
                if (segments.length === 4 && segments[3]) {
                    const singleId = parseInt(segments[3]);
                    const product = STATIC_PRODUCTS.find(p => p.id === singleId);
                    if (product) {
                        const related = STATIC_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
                        return resolve({ product, related });
                    }
                    return resolve(null);
                }

                // Filtering array
                let results = STATIC_PRODUCTS.filter(p => {
                    let match = true;
                    if (category && p.category !== category) match = false;
                    if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.brand.toLowerCase().includes(search.toLowerCase())) match = false;
                    if (p.price < minPrice || p.price > maxPrice) match = false;
                    return match;
                });
                
                // Sorting
                if (sort === 'price-asc') results.sort((a,b) => a.price - b.price);
                if (sort === 'price-desc') results.sort((a,b) => b.price - a.price);
                if (sort === 'rating') results.sort((a,b) => b.rating.rate - a.rating.rate);
                if (sort === 'newest') results.sort((a,b) => b.id - a.id);
                if (sort === 'popular') results.sort((a,b) => b.rating.count - a.rating.count);

                const sliced = results.slice(0, limit);
                return resolve({ products: sliced, total: results.length, page: 1, pages: 1 });
            }
            
            // CATEGORIES
            if (url.startsWith('/api/categories')) {
                const cats = {};
                STATIC_PRODUCTS.forEach(p => {
                    if(!cats[p.category]) cats[p.category] = { name: p.category, count: 0, subcategories: [] };
                    cats[p.category].count++;
                    if(!cats[p.category].subcategories.includes(p.subcategory)) cats[p.category].subcategories.push(p.subcategory);
                });
                return resolve(Object.values(cats).sort((a,b) => a.name.localeCompare(b.name)));
            }

            // BRANDS
            if (url.startsWith('/api/brands')) {
                const brands = [...new Set(STATIC_PRODUCTS.map(p => p.brand))].sort();
                return resolve(brands);
            }

            // ADMIN STATS OVERRIDE
            if (url.startsWith('/api/admin/stats')) {
                return resolve({
                    totalProducts: STATIC_PRODUCTS.length,
                    totalOrders: 0,
                    totalUsers: 1,
                    totalRevenue: 0,
                    categoryStats: { "electronics": 5, "fashion": 3 },
                    recentOrders: []
                });
            }

            resolve(null);
        }, 150);
    });
}
`;

// Inject into API post override (dummy)
const postRouter = `
async function apiPost(url, body) {
    console.log("Static Auth/Order Intercept:", url);
    return new Promise((resolve) => {
        setTimeout(() => {
            if (url.includes('/auth/login') || url.includes('/auth/signup')) {
                resolve({ user: { id: 999, name: body.name || "Static User", email: body.email }, token: 'static-mock-token' });
            } else if (url.includes('/orders')) {
                resolve({ id: "ORD-" + Math.floor(Math.random() * 90000), total: body.total, status: "processing" });
            } else {
                resolve(null);
            }
        }, 300);
    });
}
`;

// Replace original apiGet / apiPost functions using regex
let newAppJs = originalAppJs
    .replace(/async function apiGet[\\s\\S]*?\\n}/g, staticRouter)
    .replace(/async function apiPost[\\s\\S]*?\\n}/g, postRouter);

// Combine data and new logic
fs.writeFileSync('./github-pages-version/js/app.js', dataFile + "\\n\\n" + newAppJs);
console.log("app.js has been successfully overridden to operate purely staticaly offline.");
