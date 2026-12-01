const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const message = document.getElementById("message");
const pendingList = document.getElementById("pending-list");
const completedList = document.getElementById("completed-list");
const pendingCount = document.getElementById("pending-count");
const completedCount = document.getElementById("completed-count");

const STORAGE_KEY = "oibsip-todo-tasks";

let tasks = [];
let editingId = null;

/* ---------- Saving and loading (localStorage) ---------- */
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.log("Could not save tasks:", error);
  }
}

function loadTasks() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    tasks = data ? JSON.parse(data) : [];
  } catch (error) {
    tasks = [];
  }
}

/* ---------- Helpers ---------- */
function formatTime(timestamp) {
  return new Date(timestamp).toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short"
  });
}

function showMessage(text) {
  message.textContent = text;
  message.hidden = false;
}

function hideMessage() {
  message.hidden = true;
}

/* ---------- Actions ---------- */
function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    showMessage("Please type a task first.");
    return;
  }

  hideMessage();
  tasks.push({
    id: Date.now(),
    text: text,
    completed: false,
    createdAt: Date.now(),
    completedAt: null
  });
  taskInput.value = "";
  saveTasks();
  render();
}

function toggleTask(id) {
  const task = tasks.find(function (t) { return t.id === id; });
  if (!task) return;
  task.completed = !task.completed;
  task.completedAt = task.completed ? Date.now() : null;
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(function (t) { return t.id !== id; });
  if (editingId === id) editingId = null;
  saveTasks();
  render();
}

function startEdit(id) {
  editingId = id;
  render();
}

function saveEdit(id, newText) {
  const text = newText.trim();
  if (text === "") {
    showMessage("A task cannot be empty.");
    return;
  }
  hideMessage();
  const task = tasks.find(function (t) { return t.id === id; });
  if (task) task.text = text;
  editingId = null;
  saveTasks();
  render();
}

function cancelEdit() {
  editingId = null;
  hideMessage();
  render();
}

/* ---------- Drawing the lists ---------- */
function makeButton(label, className, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = label;
  btn.className = className;
  btn.addEventListener("click", onClick);
  return btn;
}

function createTaskItem(task) {
  const li = document.createElement("li");
  li.className = task.completed ? "task completed" : "task";

  // Complete / undo checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.title = task.completed ? "Mark as pending" : "Mark as complete";
  checkbox.addEventListener("change", function () {
    toggleTask(task.id);
  });
  li.appendChild(checkbox);

  const body = document.createElement("div");
  body.className = "task-body";
  const actions = document.createElement("div");
  actions.className = "actions";

  if (editingId === task.id) {
    // Inline edit mode
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "edit-input";
    editInput.value = task.text;
    editInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") saveEdit(task.id, editInput.value);
      if (event.key === "Escape") cancelEdit();
    });
    body.appendChild(editInput);

    actions.appendChild(makeButton("Save", "btn-save", function () {
      saveEdit(task.id, editInput.value);
    }));
    actions.appendChild(makeButton("Cancel", "btn-cancel", cancelEdit));

    setTimeout(function () { editInput.focus(); }, 0);
  } else {
    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;
    body.appendChild(text);

    const added = document.createElement("span");
    added.className = "time";
    added.textContent = "Added: " + formatTime(task.createdAt);
    body.appendChild(added);

    if (task.completed && task.completedAt) {
      const done = document.createElement("span");
      done.className = "time";
      done.textContent = "Completed: " + formatTime(task.completedAt);
      body.appendChild(done);
    }

    actions.appendChild(makeButton("Edit", "btn-edit", function () {
      startEdit(task.id);
    }));
    actions.appendChild(makeButton("Delete", "btn-delete", function () {
      deleteTask(task.id);
    }));
  }

  li.appendChild(body);
  li.appendChild(actions);
  return li;
}

function fillList(listElement, items, emptyText) {
  listElement.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = emptyText;
    listElement.appendChild(empty);
    return;
  }

  items.forEach(function (task) {
    listElement.appendChild(createTaskItem(task));
  });
}

function render() {
  const pending = tasks.filter(function (t) { return !t.completed; });
  const completed = tasks.filter(function (t) { return t.completed; });

  pendingCount.textContent = pending.length + " pending";
  completedCount.textContent = completed.length + " completed";

  fillList(pendingList, pending, "Nothing to do. Add your first task above!");
  fillList(completedList, completed, "No completed tasks yet. Keep going!");
}

/* ---------- Events ---------- */
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") addTask();
});

loadTasks();
render();