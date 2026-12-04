const fs = require('fs');
const path = require('path');

function runTests() {
  console.log('--- MiniTasks Live Quality Gate ---');
  
  const files = ['index.html', 'style.css', 'app.js'];
  const missing = files.filter(f => !fs.existsSync(path.join(__dirname, f)));
  
  if (missing.length > 0) {
    console.error('FAILED: Missing files:', missing.join(', '));
    process.exit(1);
  }
  
  console.log('SUCCESS: All required files present.');
  console.log('Quality Gate Passed.');
  process.exit(0);
}

runTests();