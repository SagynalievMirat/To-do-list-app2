// API: DummyJSON Todos (https://dummyjson.com/docs/todos), ключ не нужен.
// Это тестовый API: он принимает запросы (GET, POST, PUT, DELETE) и отвечает как настоящий,
// но не сохраняет изменения на сервере. Поэтому состояние списка хранится ещё и в localStorage.
const API = "https://dummyjson.com/todos";
const STORAGE_KEY = "daily-todos";

const form = document.getElementById("addForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const statusEl = document.getElementById("status");

let tasks = []; // { id, text, done, remote }
let statusTimer;

async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}

const jsonOptions = (method, body) => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

function setStatus(message, isError = false, autoClear = false) {
  clearTimeout(statusTimer);
  statusEl.textContent = message;
  statusEl.classList.toggle("error", isError);
  if (autoClear) statusTimer = setTimeout(() => (statusEl.textContent = ""), 3500);
}

function saveTasks() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); } catch (e) { /* хранилище недоступно */ }
}

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function render() {
  list.replaceChildren();
  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No tasks yet. Add your first one!";
    list.append(empty);
    return;
  }
  for (const task of tasks) {
    const li = document.createElement("li");
    li.className = "task" + (task.done ? " done" : "");

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const doneBtn = document.createElement("button");
    doneBtn.className = "btn btn-done";
    doneBtn.textContent = task.done ? "Undone" : "Done";
    doneBtn.addEventListener("click", () => toggleTask(task));

    const removeBtn = document.createElement("button");
    removeBtn.className = "btn btn-remove";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => removeTask(task));

    li.append(text, doneBtn, removeBtn);
    list.append(li);
  }
}

// GET: первая загрузка задач с сервера
async function init() {
  const saved = loadSaved();
  if (saved) {
    tasks = saved;
    render();
    return;
  }
  setStatus("Loading tasks...");
  try {
    const data = await request(API + "?limit=6");
    tasks = data.todos.map(t => ({ id: t.id, text: t.todo, done: t.completed, remote: true }));
    saveTasks();
    setStatus("");
  } catch (e) {
    setStatus("Could not load tasks. Check your connection.", true);
  }
  render();
}

// POST: добавление задачи
async function addTask(text) {
  const task = { id: "local-" + Date.now(), text, done: false, remote: false };
  tasks.unshift(task);
  saveTasks();
  render();
  try {
    await request(API + "/add", jsonOptions("POST", { todo: text, completed: false, userId: 1 }));
  } catch (e) {
    setStatus("Task saved locally, but the server is unavailable.", true, true);
  }
}

// PUT: смена статуса Done / Undone
async function toggleTask(task) {
  task.done = !task.done;
  saveTasks();
  render();
  if (!task.remote) return; // задача создана на странице, на сервере её ещё нет
  try {
    await request(`${API}/${task.id}`, jsonOptions("PUT", { completed: task.done }));
  } catch (e) {
    task.done = !task.done; // откат, если сервер не принял изменение
    saveTasks();
    render();
    setStatus("Server error: the change was not applied.", true, true);
  }
}

// DELETE: удаление задачи
async function removeTask(task) {
  if (task.remote) {
    try {
      await request(`${API}/${task.id}`, { method: "DELETE" });
    } catch (e) {
      setStatus("Server error: the task was not removed.", true, true);
      return;
    }
  }
  tasks = tasks.filter(t => t.id !== task.id);
  saveTasks();
  render();
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }
  addTask(text);
  input.value = "";
  input.focus();
});

init();
