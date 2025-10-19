const tasks = [];

const taskList = document.getElementById("taskList");
const taskForm = document.getElementById("taskForm");
const titleInput = document.getElementById("titleInput");
const descInput = document.getElementById("descInput");

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask();
});

function addTask() {
  const title = titleInput.value.trim();
  const desc = descInput.value.trim();

  if (title === "" || desc === "") return;

  const task = { title, desc, completed: false };
  tasks.push(task);

  titleInput.value = "";
  descInput.value = "";

  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const div = document.createElement("div");
    div.className = "task";
    if (task.completed) div.classList.add("completed");

    const title = document.createElement("h3");
    title.textContent = task.title;

    const desc = document.createElement("p");
    desc.textContent = task.desc;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = "×";
    deleteBtn.addEventListener("click", () => deleteTask(index));

    div.addEventListener("click", () => toggleComplete(index));

    div.appendChild(title);
    div.appendChild(desc);
    div.appendChild(deleteBtn);
    taskList.appendChild(div);
  });
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}
