const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const clearAllBtn = document.getElementById('clearAllBtn');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
renderTasks();

// Add a new task
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ text, completed: false });
  saveTasks();
  renderTasks();

  taskInput.value = '';
  taskInput.focus();
}

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Create a single task <li> element
function createTaskElement(task, index) {
  const li = document.createElement('li');
  li.className = task.completed ? 'completed show' : 'show';
  li.dataset.index = index;

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = task.text;

  const delBtn = document.createElement('button');
  delBtn.className = 'delete-btn';
  delBtn.textContent = 'Delete';

  li.appendChild(span);
  li.appendChild(delBtn);

  return li;
}

// Render all tasks
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const taskEl = createTaskElement(task, index);
    taskList.appendChild(taskEl);
  });
}

// Event delegation for delete & toggle
taskList.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  const index = li.dataset.index;

  if (e.target.classList.contains('delete-btn')) {
    li.classList.add('removing');
    li.style.height = li.offsetHeight + 'px';
    li.offsetHeight; // force reflow
    li.style.height = '0';

    setTimeout(() => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    }, 300);
  }

  if (e.target.classList.contains('task-text')) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
  }
});

// Add with button or Enter
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

// Clear all tasks
clearAllBtn.addEventListener('click', () => {
  tasks = [];
  saveTasks();
  renderTasks();
  taskInput.focus();
});
