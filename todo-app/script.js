const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const filterBtns = document.querySelectorAll('.filter-btn');
let currentFilter = 'all';
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === '') return; // don't add empty tasks

  const newTask = {
    text: taskText,
    completed: false
  };

  tasks.push(newTask);
  taskInput.value = ''; 
  saveTasks();

  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = '';

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true; // 'all'
  });

  filteredTasks.forEach((task) => {
    const index = tasks.indexOf(task); // find its real index in the full array

    const li = document.createElement('li');
    if (task.completed) li.classList.add('completed');

    li.innerHTML = `
      <span>${task.text}</span>
      <button class="delete-btn">✕</button>
    `;

    const span = li.querySelector('span');
    span.addEventListener('click', () => {
      toggleComplete(index);
    });

    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
      deleteTask(index);
    });

    taskList.appendChild(li);
  });
}

addBtn.addEventListener('click', addTask);

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();   // add this line
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;

    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    renderTasks();
  });
});
renderTasks();