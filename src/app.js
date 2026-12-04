document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('taskInput');
  const addTaskBtn = document.getElementById('addTaskBtn');
  const taskList = document.getElementById('taskList');

  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  const renderTasks = () => {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <input type="checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
        <span style="text-decoration: ${task.completed ? 'line-through' : 'none'}">${task.text}</span>
        <button data-index="${index}">Löschen</button>
      `;
      taskList.appendChild(li);
    });
  };

  const saveTasks = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
  };

  addTaskBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text) {
      tasks.push({ text, completed: false });
      taskInput.value = '';
      saveTasks();
    }
  });

  taskList.addEventListener('change', (e) => {
    if (e.target.tagName === 'INPUT') {
      const index = e.target.getAttribute('data-index');
      tasks[index].completed = e.target.checked;
      saveTasks();
    }
  });

  taskList.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
      const index = e.target.getAttribute('data-index');
      tasks.splice(index, 1);
      saveTasks();
    }
  });

  renderTasks();
});