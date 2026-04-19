import os
import re

directory = r"c:\Users\HP\OneDrive\Desktop\DBMS new"

for filename in os.listdir(directory):
    if filename.endswith(".html"):
        filepath = os.path.join(directory, filename)
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()

            # Fix Search Icon
            content = re.sub(r'<span class="search-icon">.*?</span>', r'<span class="search-icon">🔍</span>', content, flags=re.DOTALL)
            
            # Fix Wishlist Icon (Navbar)
            content = re.sub(r'<a href="wishlist\.html" class="nav-action-btn"( title="Wishlist")?>.*?<span class="badge wishlist-count"', r'<a href="wishlist.html" class="nav-action-btn" title="Wishlist">\n          ❤️<span class="badge wishlist-count"', content, flags=re.DOTALL)
            
            # Fix Contact Us Phone Icon
            content = re.sub(r'Contact Us .*?</h4>', r'Contact Us ☎️</h4>', content)
            
            # Fix Phone Icon next to number
            content = re.sub(r'<span style="display:flex; align-items:center; gap:8px;">.*?<a href="tel:', r'<span style="display:flex; align-items:center; gap:8px;">📞 <a href="tel:', content)
            
            # Fix Empty State Search Icon
            content = re.sub(r'<div class="empty-state-icon">.*?</div>', r'<div class="empty-state-icon">🔍</div>', content)

            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
        except Exception as e:
            print(f"Error on {filename}: {e}")
print('Emojis completely fixed via RegEx.')
