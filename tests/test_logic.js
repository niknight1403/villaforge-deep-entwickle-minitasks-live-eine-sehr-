const assert = require('assert');

function testAddTask() {
  const tasks = [];
  const newTask = { id: 1, text: 'Test Task', completed: false };
  tasks.push(newTask);
  assert.strictEqual(tasks.length, 1);
  assert.strictEqual(tasks[0].text, 'Test Task');
  console.log('testAddTask passed');
}

testAddTask();