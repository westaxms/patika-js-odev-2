
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const toastEl = document.getElementById('liveToast');
const toastMessage = document.getElementById('toastMessage');
const toast = new bootstrap.Toast(toastEl);

window.addEventListener('DOMContentLoaded', loadTasks);

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    showToast('Boş görev eklenemez!');
    return;
  }

  const taskItem = createTaskElement(taskText);
  taskList.appendChild(taskItem);
  saveTaskToLocalStorage(taskText);

  taskInput.value = '';
}

function createTaskElement(text) {
  const li = document.createElement('li');
  li.className = 'list-group-item d-flex justify-content-between align-items-center';

  const span = document.createElement('span');
  span.textContent = text;
  span.addEventListener('click', () => {
    span.classList.toggle('done');
    updateTaskStatusInLocalStorage(text);
  });

  const delBtn = document.createElement('button');
  delBtn.className = 'btn btn-sm btn-danger';
  delBtn.textContent = 'Sil';
  delBtn.addEventListener('click', () => {
    li.remove();
    deleteTaskFromLocalStorage(text);
  });

  li.appendChild(span);
  li.appendChild(delBtn);
  return li;
}

function showToast(message) {
  toastMessage.textContent = message;
  toast.show();
}

function saveTaskToLocalStorage(taskText) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push({ text: taskText, done: false });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function deleteTaskFromLocalStorage(taskText) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = tasks.filter(task => task.text !== taskText);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateTaskStatusInLocalStorage(taskText) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  const updated = tasks.map(task => {
    if (task.text === taskText) {
      return { ...task, done: !task.done };
    }
    return task;
  });
  localStorage.setItem('tasks', JSON.stringify(updated));
}

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => {
    const li = createTaskElement(task.text);
    if (task.done) li.querySelector('span').classList.add('done');
    taskList.appendChild(li);
  });
}
