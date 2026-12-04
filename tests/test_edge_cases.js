const assert = require('assert');
const { getTasks, saveTasks } = require('../src/app');

function testEmptyStorage() {
    localStorage.clear();
    const tasks = getTasks();
    assert.deepStrictEqual(tasks, [], 'Should return empty array for empty storage');
    console.log('testEmptyStorage passed');
}

function testMalformedStorage() {
    localStorage.setItem('tasks', 'not-a-json');
    const tasks = getTasks();
    assert.deepStrictEqual(tasks, [], 'Should return empty array for malformed storage');
    console.log('testMalformedStorage passed');
}

function testPersistence() {
    const testData = [{ id: 1, text: 'Test', completed: false }];
    saveTasks(testData);
    const tasks = getTasks();
    assert.deepStrictEqual(tasks, testData, 'Should persist data correctly');
    console.log('testPersistence passed');
}

testEmptyStorage();
testMalformedStorage();
testPersistence();