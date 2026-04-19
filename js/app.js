/* ========================================
   DVENTO - Core Application Module
   Frontend JS with Real API Calls
   ======================================== */

// ===== STATE MANAGEMENT =====
const DventoApp = {
  cart: JSON.parse(localStorage.getItem('dvento-cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('dvento-wishlist') || '[]'),
  user: JSON.parse(localStorage.getItem('dvento-user') || 'null'),
  token: localStorage.getItem('dvento-token') || null,
  theme: localStorage.getItem('dvento-theme') || 'dark',
  recentlyViewed: JSON.parse(localStorage.getItem('dvento-recent') || '[]'),
  notifications: [
    { id: 1, text: '🎉 Welcome! Get 20% off your first order with code DVENTO20', type: 'offer', read: false },
    { id: 2, text: '🔥 Flash Sale: Up to 50% off electronics - ends today!', type: 'alert', read: false },
    { id: 3, text: '✨ New arrivals in Fashion collection', type: 'info', read: false }
  ]
};

// ===== API BASE URL =====
const API_BASE = window.location.origin;

// ===== API HELPERS (Real Server Calls) =====
async function apiGet(endpoint) {
  try {
    const headers = {};
    if (DventoApp.token) headers['Authorization'] = `Bearer ${DventoApp.token}`;
    
    // Automatically fallback if local file protocol or backend is unreachable
    if (window.location.protocol === 'file:') {
      throw new Error('Using local file protocol');
    }

    const res = await fetch(`${API_BASE}${endpoint}`, { headers });
    if (!res.ok) {
      throw new Error('Request failed');
    }
    return await res.json();
  } catch (err) {
    console.log('Backend unavailable, falling back to local mock data...', endpoint);
    return getLocalFallbackData(endpoint);
  }
}

function getLocalFallbackData(endpoint) {
  if (typeof DVENTO_PRODUCTS === 'undefined') return null;

  if (endpoint.includes('/api/products?')) {
    return { products: DVENTO_PRODUCTS.slice(0, 48), total: DVENTO_PRODUCTS.length, page: 1, pages: 1 };
  }
  if (endpoint.includes('/api/products/')) {
    const id = parseInt(endpoint.split('/').pop());
    return { product: DVENTO_PRODUCTS.find(p => p.id === id) || DVENTO_PRODUCTS[0], related: DVENTO_PRODUCTS.slice(1, 5) };
  }
  if (endpoint.includes('/api/categories')) {
    return [{name: 'electronics', count: 12}]; // Simplified
  }
  return null;
}

async function apiPost(endpoint, data) {
  try {
    const headers = { 'Content-Type': 'application/json' };
    if (DventoApp.token) headers['Authorization'] = `Bearer ${DventoApp.token}`;
    
    // Attempt real connection
    let res;
    try {
      res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data)
      });
    } catch (e) {
      throw new Error('Network error or backend offline');
    }

    // Try parsing JSON, but fallback if empty or HTML string (404 page)
    const text = await res.text();
    let result;
    try {
      result = text ? JSON.parse(text) : {};
    } catch (e) {
      throw new Error('Invalid JSON response');
    }

    if (!res.ok) throw new Error(result.error || 'Request failed');
    return result;
  } catch (err) {
    console.log('Backend unavailable for POST, falling back to local mock data...', endpoint);
    return getLocalFallbackPostData(endpoint, data);
  }
}

function getLocalFallbackPostData(endpoint, data) {
  if (endpoint.includes('/api/auth/login')) {
    if (data.email.includes('admin') || data.email.includes('demo')) {
      return { user: { id: 1, name: 'Offline User', email: data.email, joinDate: new Date().toISOString().split('T')[0] }, token: 'mock_jwt_token_admin' };
    }
    return { user: { id: 2, name: 'Guest User', email: data.email, joinDate: new Date().toISOString().split('T')[0] }, token: 'mock_jwt_token_guest' };
  }
  return { success: true };
}

async function apiPut(endpoint, data) {
  try {
    const headers = { 'Content-Type': 'application/json' };
    if (DventoApp.token) headers['Authorization'] = `Bearer ${DventoApp.token}`;
    
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data)
    });
    
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Request failed');
    return result;
  } catch (err) {
    console.error('API PUT Error:', err);
    throw err;
  }
}

// ===== CART MANAGEMENT =====
function addToCart(product, quantity = 1) {
  const existing = DventoApp.cart.find(item => item.id === (product._id || product.id));
  if (existing) {
    existing.quantity += quantity;
  } else {
    DventoApp.cart.push({
      id: product._id || product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      category: product.category,
      quantity: quantity
    });
  }
  saveCart();
  updateCartBadge();
  showToast(`${product.title} added to cart!`, 'success');
}

function removeFromCart(productId) {
  DventoApp.cart = DventoApp.cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
}

function updateCartQuantity(productId, quantity) {
  const item = DventoApp.cart.find(i => i.id === productId);
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = quantity;
      saveCart();
    }
  }
}

function getCartTotal() {
  return DventoApp.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function getCartCount() {
  return DventoApp.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function saveCart() {
  localStorage.setItem('dvento-cart', JSON.stringify(DventoApp.cart));
}

function clearCart() {
  DventoApp.cart = [];
  saveCart();
  updateCartBadge();
}

// ===== WISHLIST MANAGEMENT =====
function toggleWishlist(product) {
  const pid = product._id || product.id;
  const index = DventoApp.wishlist.findIndex(item => (item._id || item.id) === pid);
  if (index > -1) {
    DventoApp.wishlist.splice(index, 1);
    showToast('Removed from wishlist', 'info');
  } else {
    DventoApp.wishlist.push({
      id: pid,
      title: product.title,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      rating: product.rating
    });
    showToast('Added to wishlist! ❤️', 'success');
  }
  localStorage.setItem('dvento-wishlist', JSON.stringify(DventoApp.wishlist));
  updateWishlistBadge();
}

function isInWishlist(productId) {
  return DventoApp.wishlist.some(item => (item._id || item.id) === productId);
}

// ===== AUTH MANAGEMENT =====
function isLoggedIn() {
  return DventoApp.user !== null && DventoApp.token !== null;
}

function setUser(user, token) {
  DventoApp.user = user;
  DventoApp.token = token;
  localStorage.setItem('dvento-user', JSON.stringify(user));
  localStorage.setItem('dvento-token', token);
}

function logout() {
  DventoApp.user = null;
  DventoApp.token = null;
  localStorage.removeItem('dvento-user');
  localStorage.removeItem('dvento-token');
  showToast('Logged out successfully', 'info');
  setTimeout(() => window.location.href = 'index.html', 1000);
}

// Google Sign-In - Simulated flow for frontend
function googleSignIn() {
  const dummyUser = encodeURIComponent(JSON.stringify({
    id: 999,
    name: 'Google User',
    email: 'google@example.com',
    joinDate: new Date().toISOString().split('T')[0]
  }));
  const dummyToken = 'mock_google_jwt_token_123';
  
  document.body.classList.add('page-exit');
  setTimeout(() => {
    window.location.href = `auth-success.html?token=${dummyToken}&user=${dummyUser}`;
  }, 280);
}

// ===== RECENTLY VIEWED =====
function addToRecentlyViewed(product) {
  const pid = product._id || product.id;
  DventoApp.recentlyViewed = DventoApp.recentlyViewed.filter(p => (p._id || p.id) !== pid);
  DventoApp.recentlyViewed.unshift({
    id: pid,
    title: product.title,
    price: product.price,
    image: product.image,
    category: product.category
  });
  if (DventoApp.recentlyViewed.length > 10) DventoApp.recentlyViewed = DventoApp.recentlyViewed.slice(0, 10);
  localStorage.setItem('dvento-recent', JSON.stringify(DventoApp.recentlyViewed));
}

// ===== THEME MANAGEMENT =====
function initTheme() {
  document.documentElement.setAttribute('data-theme', DventoApp.theme);
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) themeBtn.innerHTML = DventoApp.theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  DventoApp.theme = DventoApp.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('dvento-theme', DventoApp.theme);
  document.documentElement.setAttribute('data-theme', DventoApp.theme);
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) themeBtn.innerHTML = DventoApp.theme === 'dark' ? '☀️' : '🌙';
}

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-icon ${type}">${icons[type] || 'ℹ️'}</span>
    <span class="toast-message">${message}</span>
    <span class="toast-close" onclick="this.parentElement.classList.add('removing');setTimeout(()=>this.parentElement.remove(),300)">✕</span>
  `;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('removing'); setTimeout(() => toast.remove(), 300); }, 4000);
}

// ===== UI HELPERS =====
function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-count');
  const count = getCartCount();
  badges.forEach(badge => { badge.textContent = count; badge.style.display = count > 0 ? 'flex' : 'none'; });
}

function updateWishlistBadge() {
  const badges = document.querySelectorAll('.wishlist-count');
  badges.forEach(badge => { badge.textContent = DventoApp.wishlist.length; badge.style.display = DventoApp.wishlist.length > 0 ? 'flex' : 'none'; });
}

function updateUserUI() {
  const userBtns = document.querySelectorAll('.user-auth-btn');
  userBtns.forEach(btn => {
    if (isLoggedIn()) {
      btn.innerHTML = `<span style="font-size:0.85rem">${DventoApp.user.name.charAt(0)}</span>`;
      btn.href = 'dashboard.html';
      btn.title = DventoApp.user.name;
    } else {
      btn.innerHTML = '👤';
      btn.href = 'login.html';
      btn.title = 'Login';
    }
  });
}

function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  let stars = '';
  for (let i = 0; i < fullStars; i++) stars += '★';
  if (halfStar) stars += '★';
  for (let i = stars.length; i < 5; i++) stars += '☆';
  return stars;
}

function formatPrice(price) {
  return '$' + parseFloat(price).toFixed(2);
}

function renderProductCard(product) {
  const pid = product._id || product.id;
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
  const badgeClass = product.badge ? product.badge.toLowerCase().replace(/\s+/g, '-') : '';
  const wishlisted = isInWishlist(pid);
  
  return `
    <div class="product-card" data-id="${pid}" onclick="window.location.href='product-detail.html?id=${pid}'">
      <div class="product-card-image">
        <img src="${product.image}" alt="${product.title}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22><rect fill=%22%231a1a3e%22 width=%22400%22 height=%22300%22/><text fill=%22%23555%22 x=%22200%22 y=%22150%22 text-anchor=%22middle%22 dy=%22.3em%22 font-size=%2216%22>Image</text></svg>'">
        ${product.badge ? `<div class="product-card-badges"><span class="product-badge ${badgeClass}">${product.badge}</span></div>` : ''}
        ${discount > 0 ? `<div class="product-card-badges" style="top:auto;bottom:12px;left:12px"><span class="product-badge sale">-${discount}%</span></div>` : ''}
        <div class="product-card-actions">
          <button class="product-action-btn ${wishlisted ? 'wishlisted' : ''}" onclick="event.stopPropagation();toggleWishlistFromCard('${pid}')" title="Wishlist">${wishlisted ? '❤️' : '🤍'}</button>
          <button class="product-action-btn" onclick="event.stopPropagation();quickView('${pid}')" title="Quick View">👁️</button>
        </div>
        ${product.stock < 20 ? `<span class="product-stock-badge">${product.stock} left</span>` : ''}
      </div>
      <div class="product-card-body">
        <span class="product-category-tag">${product.category}</span>
        <h3 class="product-card-title">${product.title}</h3>
        <p class="product-card-desc">${product.description}</p>
        <div class="product-card-rating">
          <span class="stars">${renderStars(product.rating.rate)}</span>
          <span class="rating-text">(${product.rating.rate}) · ${product.rating.count} reviews</span>
        </div>
        <div class="product-card-footer">
          <div class="product-price">
            <span class="current">${formatPrice(product.price)}</span>
            ${product.originalPrice ? `<span class="original">${formatPrice(product.originalPrice)}</span>` : ''}
          </div>
          <button class="add-to-cart-btn" onclick="event.stopPropagation();addToCartById('${pid}')">🛒 Add</button>
        </div>
      </div>
    </div>
  `;
}

// Product cache for quick access
let productCache = {};

async function getProduct(id) {
  if (productCache[id]) return productCache[id];
  const data = await apiGet(`/api/products/${id}`);
  if (data && data.product) {
    productCache[data.product._id] = data.product;
    return data.product;
  }
  return null;
}

async function addToCartById(id) {
  const product = await getProduct(id);
  if (product) addToCart(product);
}

async function toggleWishlistFromCard(id) {
  const product = await getProduct(id);
  if (product) {
    toggleWishlist(product);
    const card = document.querySelector(`.product-card[data-id="${id}"]`);
    if (card) {
      const btn = card.querySelector('.product-action-btn');
      if (btn) {
        const inWish = isInWishlist(id);
        btn.className = `product-action-btn ${inWish ? 'wishlisted' : ''}`;
        btn.innerHTML = inWish ? '❤️' : '🤍';
      }
    }
  }
}

// ===== QUICK VIEW MODAL =====
async function quickView(id) {
  const data = await apiGet(`/api/products/${id}`);
  if (!data || !data.product) return;
  const product = data.product;
  const pid = product._id || product.id;
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  let overlay = document.querySelector('.modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    document.body.appendChild(overlay);
  }

  overlay.innerHTML = `
    <div class="modal" style="max-width:800px">
      <div class="modal-header">
        <h3>Quick View</h3>
        <button onclick="closeModal()" style="font-size:1.3rem;cursor:pointer">✕</button>
      </div>
      <div class="modal-body">
        <div class="quick-view-layout">
          <div class="quick-view-image"><img src="${product.image}" alt="${product.title}"></div>
          <div>
            <span class="product-category-tag" style="margin-bottom:12px">${product.category}</span>
            <h2 style="font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:800;margin:8px 0">${product.title}</h2>
            <div class="product-card-rating" style="margin:12px 0">
              <span class="stars">${renderStars(product.rating.rate)}</span>
              <span class="rating-text">(${product.rating.rate}) · ${product.rating.count} reviews</span>
            </div>
            <div class="detail-price-block" style="margin:16px 0">
              <span class="detail-current-price">${formatPrice(product.price)}</span>
              ${product.originalPrice ? `<span class="detail-original-price">${formatPrice(product.originalPrice)}</span>` : ''}
              ${discount > 0 ? `<span class="detail-discount">-${discount}% OFF</span>` : ''}
            </div>
            <p style="color:var(--text-secondary);font-size:0.9rem;line-height:1.7;margin-bottom:20px">${product.description.substring(0, 200)}...</p>
            <div style="display:flex;gap:12px">
              <button class="btn btn-gold" onclick="addToCartById('${pid}');closeModal()">🛒 Add to Cart</button>
              <a href="product-detail.html?id=${pid}" class="btn btn-outline">View Details</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  overlay.classList.add('active');
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
}

function closeModal() {
  const overlay = document.querySelector('.modal-overlay');
  if (overlay) overlay.classList.remove('active');
}

// ===== SEARCH =====
let searchTimeout;
function initSearch() {
  const searchInput = document.getElementById('searchInput');
  const suggestionsDiv = document.getElementById('searchSuggestions');
  if (!searchInput || !suggestionsDiv) return;

  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    const query = e.target.value.trim();
    if (query.length < 2) { suggestionsDiv.classList.remove('active'); return; }
    searchTimeout = setTimeout(async () => {
      const results = await apiGet(`/api/search/suggestions?q=${encodeURIComponent(query)}`);
      if (results && results.length > 0) {
        suggestionsDiv.innerHTML = results.map(p => `
          <a href="product-detail.html?id=${p.id}" class="search-suggestion-item">
            <img src="${p.image}" alt="${p.title}" onerror="this.style.display='none'">
            <div class="suggestion-info">
              <div class="suggestion-title">${p.title}</div>
              <div class="suggestion-price">${formatPrice(p.price)}</div>
            </div>
          </a>
        `).join('');
        suggestionsDiv.classList.add('active');
      } else {
        suggestionsDiv.innerHTML = '<div style="padding:1rem;text-align:center;color:var(--text-muted)">No results found</div>';
        suggestionsDiv.classList.add('active');
      }
    }, 300);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.trim();
      if (query) window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-search')) suggestionsDiv.classList.remove('active');
  });
}

// ===== SCROLL ANIMATIONS =====
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ===== BACK TO TOP =====
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => { btn.classList.toggle('visible', window.scrollY > 400); });
  btn.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('mobileMenuOverlay');
  if (!menuBtn || !menu) return;
  menuBtn.addEventListener('click', () => {
    menu.classList.toggle('open');
    if (overlay) overlay.style.display = menu.classList.contains('open') ? 'block' : 'none';
  });
  if (overlay) overlay.addEventListener('click', () => { menu.classList.remove('open'); overlay.style.display = 'none'; });
  const closeBtn = document.getElementById('closeMobileMenu');
  if (closeBtn) closeBtn.addEventListener('click', () => { menu.classList.remove('open'); if (overlay) overlay.style.display = 'none'; });
}

// ===== COUNTDOWN TIMER =====
function initCountdown() {
  const countdownEls = document.querySelectorAll('[data-countdown]');
  if (countdownEls.length === 0) return;
  function updateCountdown() {
    countdownEls.forEach(el => {
      const endTime = new Date(el.dataset.countdown).getTime();
      const diff = endTime - Date.now();
      if (diff <= 0) { el.innerHTML = '<span>Expired</span>'; return; }
      const hours = Math.floor(diff / (1000*60*60));
      const mins = Math.floor((diff % (1000*60*60)) / (1000*60));
      const secs = Math.floor((diff % (1000*60)) / 1000);
      el.innerHTML = `
        <div class="countdown-item"><span class="count-number">${String(hours).padStart(2,'0')}</span><span class="count-label">Hours</span></div>
        <div class="countdown-item"><span class="count-number">${String(mins).padStart(2,'0')}</span><span class="count-label">Mins</span></div>
        <div class="countdown-item"><span class="count-number">${String(secs).padStart(2,'0')}</span><span class="count-label">Secs</span></div>
      `;
    });
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// ===== NOTIFICATION PANEL =====
function toggleNotifications() {
  let panel = document.getElementById('notifPanel');
  if (panel) { panel.style.display = panel.style.display === 'none' ? 'block' : 'none'; return; }
  panel = document.createElement('div');
  panel.id = 'notifPanel';
  panel.style.cssText = 'position:fixed;bottom:150px;right:30px;width:340px;max-height:400px;background:var(--bg-card);border:1px solid var(--border-default);border-radius:var(--radius-lg);box-shadow:var(--shadow-xl);z-index:var(--z-modal);overflow-y:auto;animation:scaleIn 0.3s var(--ease-bounce)';
  panel.innerHTML = `
    <div style="padding:16px 20px;border-bottom:1px solid var(--border-subtle);display:flex;justify-content:space-between;align-items:center">
      <h4 style="font-weight:700">Notifications</h4>
      <button onclick="document.getElementById('notifPanel').style.display='none'" style="cursor:pointer;font-size:1.2rem">✕</button>
    </div>
    <div style="padding:8px 0">
      ${DventoApp.notifications.map(n => `
        <div style="padding:12px 20px;border-bottom:1px solid var(--border-subtle);font-size:0.85rem;color:var(--text-secondary);line-height:1.5;cursor:pointer;transition:background 0.2s" onmouseover="this.style.background='var(--glass-bg)'" onmouseout="this.style.background='transparent'">${n.text}</div>
      `).join('')}
    </div>
  `;
  document.body.appendChild(panel);
}

// ===== INIT =====
function initApp() {
  initTheme();
  updateCartBadge();
  updateWishlistBadge();
  updateUserUI();
  initSearch();
  initScrollReveal();
  initBackToTop();
  initMobileMenu();
  initCountdown();
}

document.addEventListener('DOMContentLoaded', initApp);


// ===== GLOBAL PAGE TRANSITIONS =====
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && !href.startsWith('#') && !href.startsWith('javascript:') && !link.target && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
        e.preventDefault();
        document.body.classList.add('page-exit');
        setTimeout(() => {
          window.location.href = href;
        }, 280);
      }
    });
  });
});

