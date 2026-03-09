const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addTask");
const list = document.getElementById("taskList");

addBtn.addEventListener("click", function () {
  const task = input.value.trim();

  if (task === "") {
    alert("Please enter something!");
    return;
  }
  const li = document.createElement("li");
  li.textContent = task;
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";

  delBtn.addEventListener("click", function () {
    li.remove();
  });
  li.appendChild(delBtn);
  list.appendChild(li);
  input.value = "";
});
