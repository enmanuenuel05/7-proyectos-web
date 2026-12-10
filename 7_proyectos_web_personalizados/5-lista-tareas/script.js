const form = document.getElementById('todoForm');
const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('custom_tasks')) || [];
let currentFilter = 'all';

function saveAndRender() {
  localStorage.setItem('custom_tasks', JSON.stringify(tasks));
  taskList.innerHTML = '';

  const filtered = tasks.filter(t => {
    if (currentFilter === 'pending') return !t.done;
    if (currentFilter === 'done') return t.done;
    return true;
  });

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item ${task.priority} ${task.done ? 'done' : ''}`;
    li.innerHTML = `<span>${task.text}</span><button class="del-btn" title="Eliminar">✕</button>`;
    li.querySelector('span').addEventListener('click', () => {
      task.done = !task.done;
      saveAndRender();
    });
    li.querySelector('.del-btn').addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveAndRender();
    });
    taskList.appendChild(li);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.unshift({ id: Date.now(), text, priority: prioritySelect.value, done: false });
  taskInput.value = '';
  saveAndRender();
});

document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    saveAndRender();
  });
});

saveAndRender();