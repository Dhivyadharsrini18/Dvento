import os

filepath = r"c:\Users\HP\OneDrive\Desktop\DBMS new\index.html"
with open(filepath, 'r', encoding='utf-8') as f:
    lines = f.readlines()

if len(lines) > 300:
    lines[38] = '        <span class="search-icon">🔍</span>\n'
    lines[46] = '          ❤️<span class="badge wishlist-count" style="display:none">0</span>\n'
    lines[79] = '      <a href="index.html">🏠 Home</a>\n'
    lines[84] = '      <a href="products.html?category=home">🏘️ Home & Living</a>\n'
    lines[87] = '      <a href="wishlist.html">❤️ Wishlist</a>\n'
    lines[89] = '      <a href="dashboard.html">📊 Dashboard</a>\n'
    lines[296] = '            <h4 style="color:var(--text-primary); margin-bottom:12px; font-size:1.05rem;">Contact Us ☎️</h4>\n'
    lines[299] = '              <span style="display:flex; align-items:center; gap:8px;">📞 <a href="tel:+919003269887" style="color:var(--text-primary); text-decoration:none; font-weight:500; transition:color 0.2s;" onmouseover="this.style.color=\'var(--accent-cyan)\'" onmouseout="this.style.color=\'var(--text-primary)\'">9003269887</a></span>\n'

with open(filepath, 'w', encoding='utf-8') as f:
    f.writelines(lines)
print('Index lines replaced.')
