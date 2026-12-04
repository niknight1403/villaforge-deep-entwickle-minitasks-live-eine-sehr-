// Load-Guard: Integritätsprüfung für localStorage
function getTasks() {
  try {
    const stored = localStorage.getItem('minitasks');
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('LocalStorage korrupt, setze zurück:', e);
    localStorage.removeItem('minitasks');
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem('minitasks', JSON.stringify(tasks));
}

// Initialisierung
document.addEventListener('DOMContentLoaded', () => {
  const tasks = getTasks();
  renderTasks(tasks);
});

function renderTasks(tasks) {
  const list = document.getElementById('task-list');
  if (!list) return;
  list.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.textContent = task.text;
    list.appendChild(li);
  });
}