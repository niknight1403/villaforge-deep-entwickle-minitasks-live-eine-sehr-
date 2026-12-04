const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');

if (html.includes('MiniTasks') && html.includes('localStorage')) {
    console.log('Smoke Test Passed: App structure valid.');
    process.exit(0);
} else {
    console.error('Smoke Test Failed: Missing critical elements.');
    process.exit(1);
}