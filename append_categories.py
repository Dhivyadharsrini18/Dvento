import os

desktop_nav_old = '<a href="products.html?category=books" class="nav-cat-link">Books</a>'
desktop_nav_new = '''<a href="products.html?category=books" class="nav-cat-link">Books</a>
        <a href="products.html?category=automotive" class="nav-cat-link">Automotive</a>
        <a href="products.html?category=toys" class="nav-cat-link">Toys</a>
        <a href="products.html?category=pets" class="nav-cat-link">Pets</a>
        <a href="products.html?category=groceries" class="nav-cat-link">Groceries</a>
        <a href="products.html?category=office" class="nav-cat-link">Office</a>'''

mobile_nav_old = '<a href="products.html?category=sports">⚽ Sports</a>'
mobile_nav_new = '''<a href="products.html?category=sports">⚽ Sports</a>
      <a href="products.html?category=automotive">🚗 Automotive</a>
      <a href="products.html?category=toys">🎮 Toys</a>
      <a href="products.html?category=pets">🐾 Pets</a>
      <a href="products.html?category=groceries">🍎 Groceries</a>
      <a href="products.html?category=office">📎 Office</a>'''

pill_nav_old = '<button class="category-pill" onclick="filterProducts(\'accessories\')">Accessories</button>'
pill_nav_new = '''<button class="category-pill" onclick="filterProducts('accessories')">Accessories</button>
    <button class="category-pill" onclick="filterProducts('automotive')">Automotive</button>
    <button class="category-pill" onclick="filterProducts('toys')">Toys</button>
    <button class="category-pill" onclick="filterProducts('pets')">Pets</button>
    <button class="category-pill" onclick="filterProducts('groceries')">Groceries</button>
    <button class="category-pill" onclick="filterProducts('office')">Office</button>'''

directory = r"c:\Users\HP\OneDrive\Desktop\DBMS new"

for filename in os.listdir(directory):
    if filename.endswith(".html"):
        filepath = os.path.join(directory, filename)
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            content = content.replace(desktop_nav_old, desktop_nav_new)
            content = content.replace(mobile_nav_old, mobile_nav_new)
            content = content.replace(pill_nav_old, pill_nav_new)
            
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
        except Exception as e:
            print(f"Error on {filename}: {e}")
print('Categories extended!')
