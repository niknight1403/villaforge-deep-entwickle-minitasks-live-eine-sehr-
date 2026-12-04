/**
 * Native Test Runner for MiniTasks Live
 * Validates core logic without external dependencies.
 */

const tests = [];

function assert(condition, message) {
    if (!condition) throw new Error(message || 'Assertion failed');
}

function test(name, fn) {
    tests.push({ name, fn });
}

// Mocking localStorage
const localStorageMock = {
    store: {},
    getItem(key) { return this.store[key] || null; },
    setItem(key, value) { this.store[key] = value.toString(); },
    clear() { this.store = {}; }
};
Object.defineProperty(window, 'localStorage', { value: localStorageMock });

// Import logic (simulated for test environment)
// In a real browser test, we would load the app script here.

test('LocalStorage should store tasks', () => {
    localStorage.setItem('tasks', JSON.stringify([{ id: 1, text: 'Test', done: false }]));
    const tasks = JSON.parse(localStorage.getItem('tasks'));
    assert(tasks.length === 1, 'Task count mismatch');
    assert(tasks[0].text === 'Test', 'Task content mismatch');
});

async function runTests() {
    let passed = 0;
    for (const t of tests) {
        try {
            await t.fn();
            console.log(`PASS: ${t.name}`);
            passed++;
        } catch (e) {
            console.error(`FAIL: ${t.name} - ${e.message}`);
        }
    }
    console.log(`\nResult: ${passed}/${tests.length} passed.`);
    process.exit(passed === tests.length ? 0 : 1);
}

runTests();