document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('taskInput');
  const list = document.getElementById('taskList');
  const loadTasks = () => JSON.parse(localStorage.getItem('tasks') || '[]');
  const saveTasks = (tasks) => localStorage.setItem('tasks', JSON.stringify(tasks));
  const render = () => {
    list.innerHTML = '';
    loadTasks().forEach((t, i) => {
      const li = document.createElement('li');
      li.textContent = t.text;
      li.onclick = () => { const ts = loadTasks(); ts.splice(i, 1); saveTasks(ts); render(); };
      list.appendChild(li);
    });
  };
  window.addTask = () => {
    if (!input.value.trim()) return;
    const ts = loadTasks();
    ts.push({ text: input.value });
    saveTasks(ts);
    input.value = '';
    render();
  };
  render();
});