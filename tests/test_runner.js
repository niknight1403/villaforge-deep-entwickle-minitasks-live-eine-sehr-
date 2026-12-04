const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', {
  url: 'http://localhost'
});
global.window = dom.window;
global.document = dom.window.document;
global.localStorage = dom.window.localStorage;
global.navigator = dom.window.navigator;

const fs = require('fs');
const path = require('path');

const testFiles = ['tests/app.test.js', 'tests/regression.test.js', 'tests/smoke.test.js', 'tests/test_edge_cases.js', 'tests/test_logic.js'];

testFiles.forEach(file => {
  try {
    require(path.resolve(file));
    console.log(`Passed: ${file}`);
  } catch (err) {
    console.error(`Failed: ${file}`, err);
    process.exit(1);
  }
});