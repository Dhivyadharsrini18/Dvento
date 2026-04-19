const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const newLogoHTML = `<a href="/" class="nav-logo" style="display:flex;align-items:center;gap:12px;text-decoration:none;">
    <img src="/images/logo2.jpg" alt="DVENTO Logo" style="height: 55px; border-radius: 8px; object-fit: contain; box-shadow: 0 4px 12px rgba(139,92,246,0.2);">
    <div class="logo-text" style="display:flex;flex-direction:column;justify-content:center;">
        <span class="brand-name" style="font-size:1.6rem;font-weight:900;letter-spacing:1px;background:linear-gradient(90deg, #e9d5ff, #c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;text-transform:uppercase;line-height:1;">DVENTO</span>
        <span class="brand-tagline" style="font-size:0.7rem;color:var(--text-muted);font-weight:500;letter-spacing:2px;text-transform:uppercase;margin-top:2px;">Luxury Shopping</span>
    </div>
</a>`;

const regex = /<a href="\/" class="nav-logo"[\s\S]*?<\/a>/g;

fs.readdirSync(publicDir).forEach(file => {
  if (file.endsWith('.html')) {
    const filePath = path.join(publicDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    
    if (regex.test(content)) {
      content = content.replace(regex, newLogoHTML);
      fs.writeFileSync(filePath, content, 'utf-8');
      console.log('Updated logo with text in ' + file);
    }
  }
});
console.log("All logos updated successfully!");
