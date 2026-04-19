const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');

const unifiedFooter = `  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="brand-name">DVENTO</div>
          <p>Smart Digital Shopping Management System. Experience luxury shopping with premium products, secure payments, and world-class service.</p>
          
          <div style="margin-top:24px; padding:16px; background:rgba(139,92,246,0.1); border-radius:12px; border:1px solid rgba(139,92,246,0.2);">
            <h4 style="color:var(--text-primary); margin-bottom:12px; font-size:1.05rem;">Contact Us ☎️</h4>
            <div style="display:flex; flex-direction:column; gap:10px; font-size:0.95rem; color:var(--text-muted)">
              <span style="display:flex; align-items:center; gap:8px;">📧 <a href="mailto:dharsrinidhivya@gmail.com" style="color:var(--text-primary); text-decoration:none; font-weight:500; transition:color 0.2s;" onmouseover="this.style.color='var(--accent-cyan)'" onmouseout="this.style.color='var(--text-primary)'">dharsrinidhivya@gmail.com</a></span>
              <span style="display:flex; align-items:center; gap:8px;">📞 <a href="tel:+919003269887" style="color:var(--text-primary); text-decoration:none; font-weight:500; transition:color 0.2s;" onmouseover="this.style.color='var(--accent-cyan)'" onmouseout="this.style.color='var(--text-primary)'">9003269887</a></span>
            </div>
          </div>
          
          <div style="margin-top:20px;">
            <span style="display:inline-flex; align-items:center; gap:8px; padding:8px 16px; background:rgba(52,211,153,0.15); color:var(--accent-emerald); border-radius:30px; font-weight:700; font-size:0.9rem; border:1px solid rgba(52,211,153,0.3); box-shadow: 0 4px 12px rgba(52,211,153,0.1);">
              🇮🇳 Proudly Made in India
            </span>
          </div>

        </div>
        <div class="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/products.html">All Products</a></li>
            <li><a href="/products.html?category=electronics">Electronics</a></li>
            <li><a href="/products.html?category=fashion">Fashion</a></li>
            <li><a href="/products.html?category=jewelry">Jewelry</a></li>
            <li><a href="/products.html?category=home">Home & Living</a></li>
          </ul>
        </div>
        <div class="footer-column">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="/orders.html">Track Order</a></li>
            <li><a href="#">Returns & Refunds</a></li>
            <li><a href="#">Shipping Info</a></li>
            <li><a href="mailto:dharsrinidhivya@gmail.com">Email Us</a></li>
          </ul>
        </div>
        <div class="footer-column">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Dvento</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="/admin.html">Admin Panel</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 Dvento. All rights reserved.</p>
        <div class="footer-payments">
          <span>💳 Visa</span>
          <span>💳 Mastercard</span>
          <span>💳 PayPal</span>
          <span style="font-weight:bold;color:#4ade80">UPI / GPay</span>
        </div>
      </div>
    </div>
  </footer>`;

const regex = /<footer class="footer">[\s\S]*?<\/footer>/;

fs.readdirSync(publicDir).forEach(file => {
  if (file.endsWith('.html')) {
    const filePath = path.join(publicDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    
    if (regex.test(content)) {
      content = content.replace(regex, unifiedFooter);
      fs.writeFileSync(filePath, content, 'utf-8');
      console.log('Updated footer in ' + file);
    } else {
      console.log('No footer found in ' + file);
    }
  }
});
console.log("All footers updated successfully with unified contact and Made in India tags!");
