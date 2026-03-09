const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addTaskBtn");
const list = document.getElementById("taskList");
const toggleBtn = document.getElementById("theme-toggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// 🧠 AI Priority Detector (simple keyword-based)
function getPriority(task) {
  const text = task.toLowerCase();
  if (text.includes("urgent")) return "🔥 High";
  if (text.includes("tomorrow")) return "🕐 Medium";
  return "✅ Normal";
}

function renderTasks() {
  list.innerHTML = "";
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = "task";
    li.innerHTML = `
      <span>${t.text} <small class="priority">${t.priority}</small></span>
      <button onclick="deleteTask(${i})">❌</button>
    `;
    list.appendChild(li);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const text = input.value.trim();
  if (text === "") return;
  const priority = getPriority(text);
  tasks.push({ text, priority });
  input.value = "";
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

addBtn.addEventListener("click", addTask);
window.addEventListener("load", renderTasks);

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
