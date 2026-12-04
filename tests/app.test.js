const { addTask, toggleTask, deleteTask, loadTasks } = require('../src/app');

// Mock localStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => { store[key] = value.toString(); },
    clear: () => { store = {}; }
  };
})();
Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('MiniTasks Live Core Logic', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('addTask should add a task to localStorage', () => {
    const task = { id: 1, text: 'Test Task', completed: false };
    addTask(task);
    const stored = JSON.parse(localStorage.getItem('tasks'));
    expect(stored).toHaveLength(1);
    expect(stored[0].text).toBe('Test Task');
  });

  test('deleteTask should remove a task', () => {
    localStorage.setItem('tasks', JSON.stringify([{ id: 1, text: 'Delete Me' }]));
    deleteTask(1);
    const stored = JSON.parse(localStorage.getItem('tasks'));
    expect(stored).toHaveLength(0);
  });

  test('toggleTask should flip completion status', () => {
    localStorage.setItem('tasks', JSON.stringify([{ id: 1, text: 'Toggle Me', completed: false }]));
    toggleTask(1);
    const stored = JSON.parse(localStorage.getItem('tasks'));
    expect(stored[0].completed).toBe(true);
  });
});