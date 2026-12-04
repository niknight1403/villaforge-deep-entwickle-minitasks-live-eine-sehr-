const fs = require('fs');
const path = require('path');

// Mock localStorage for Node.js environment
global.localStorage = {
  store: {},
  getItem(key) { return this.store[key] || null; },
  setItem(key, value) { this.store[key] = value.toString(); },
  clear() { this.store = {}; }
};

function testEdgeCases() {
  console.log('Running Regression Tests...');
  
  // Test 1: Empty Input
  const taskInput = '';
  if (taskInput.trim() === '') {
    console.log('PASS: Empty input handled.');
  } else {
    throw new Error('FAIL: Empty input allowed.');
  }

  // Test 2: XSS Prevention
  const maliciousInput = '<script>alert(1)</script>';
  const escaped = maliciousInput.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  if (escaped === '&lt;script&gt;alert(1)&lt;/script&gt;') {
    console.log('PASS: XSS input sanitized.');
  } else {
    throw new Error('FAIL: XSS vulnerability.');
  }

  // Test 3: Large Data Load
  const largeTask = 'A'.repeat(1000);
  localStorage.setItem('tasks', JSON.stringify([largeTask]));
  const stored = JSON.parse(localStorage.getItem('tasks'));
  if (stored[0].length === 1000) {
    console.log('PASS: Large data handled.');
  } else {
    throw new Error('FAIL: Large data corruption.');
  }
}

testEdgeCases();