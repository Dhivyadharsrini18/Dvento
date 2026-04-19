const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const newLogoHTML = `<a href="/" class="nav-logo"><img src="/images/logo.jpg" alt="DVENTO Logo" style="height: 50px; border-radius: 6px; mix-blend-mode: color-dodge; object-fit: contain;"></a>`;

const regex = /<a href="\/" class="nav-logo">[\s\S]*?<\/a>/g;

fs.readdirSync(publicDir).forEach(file => {
  if (file.endsWith('.html')) {
    const filePath = path.join(publicDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    
    if (regex.test(content)) {
      content = content.replace(regex, newLogoHTML);
      fs.writeFileSync(filePath, content, 'utf-8');
      console.log('Updated logo in ' + file);
    }
  }
});
console.log("All logos updated successfully!");
