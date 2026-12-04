document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('taskInput');
  const addTaskBtn = document.getElementById('addTaskBtn');
  const taskList = document.getElementById('taskList');

  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  const renderTasks = () => {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.textContent = task.text;
      if (task.completed) li.style.textDecoration = 'line-through';
      
      const delBtn = document.createElement('button');
      delBtn.textContent = 'Löschen';
      delBtn.onclick = () => {
        tasks.splice(index, 1);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
      };
      
      li.appendChild(delBtn);
      taskList.appendChild(li);
    });
  };

  addTaskBtn.addEventListener('click', () => {
    if (taskInput.value.trim()) {
      tasks.push({ text: taskInput.value, completed: false });
      localStorage.setItem('tasks', JSON.stringify(tasks));
      taskInput.value = '';
      renderTasks();
    }
  });

  renderTasks();
});