def replace_line(filepath, line_num, new_content):
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    lines[line_num - 1] = new_content + "\n"
    with open(filepath, 'w', encoding='utf-8') as f:
        f.writelines(lines)

replace_line('wishlist.html', 33, '      <h1 class="page-title">My Wishlist ❤️ <span id="wishCount" style="font-size:1rem;color:var(--text-muted);font-weight:400"></span></h1>')

replace_line('dashboard.html', 40, '        <a href="wishlist.html" class="dash-nav-link"><span class="link-icon">❤️</span> Wishlist</a>')
replace_line('dashboard.html', 41, '        <a href="#settings" class="dash-nav-link" onclick="showSection(\'settings\',this)"><span class="link-icon">⚙️</span> Settings</a>')
replace_line('dashboard.html', 52, '          <div class="feature-card"><div class="feature-icon purple">❤️</div><div><h3 id="statWishlist">0</h3><p>Wishlist Items</p></div></div>')
replace_line('dashboard.html', 90, '          <h3 style="color:var(--accent-rose)">⚠️ Danger Zone</h3>')

replace_line('products.html', 48, '          <button class="filter-toggle-btn" onclick="document.querySelector(\'.filters-sidebar\').classList.toggle(\'open\')">⚙️ Filters</button>')
replace_line('products.html', 230, '      html += `<button ${current <= 1 ? \'disabled\' : \'\'} onclick="goToPage(${current-1})">←</button>`;')

print("All specific lines replaced successfully.")
