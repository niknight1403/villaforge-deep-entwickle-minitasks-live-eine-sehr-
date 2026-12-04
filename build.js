const fs = require('fs');
const path = require('path');

if (!fs.existsSync('dist')) {
  fs.mkdirSync('dist');
}

fs.copyFileSync('index.html', 'dist/index.html');
fs.copyFileSync('style.css', 'dist/style.css');
fs.copyFileSync('script.js', 'dist/script.js');

console.log('Build complete: files copied to dist/');