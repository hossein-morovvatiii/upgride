const fs = require('fs');
const path = require('path');

const srcPath = path.join(__dirname, '../src/assets/images/pwa_logo_icon_1782468073677.jpg');
const destDir = path.join(__dirname, '../public');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const target192 = path.join(destDir, 'icon-192x192.png');
const target512 = path.join(destDir, 'icon-512x512.png');

if (fs.existsSync(srcPath)) {
  fs.copyFileSync(srcPath, target192);
  fs.copyFileSync(srcPath, target512);
  console.log('✅ PWA icons copied successfully!');
} else {
  console.log('⚠️ Source logo image not found at ' + srcPath);
}
