let tasks = [];

function addTask() {
  const title = document.getElementById("taskInput").value.trim();
  const time = document.getElementById("taskTime").value;
  const desc = document.getElementById("taskDesc").value.trim();

  if (title === "") {
    alert("Please enter a task title!");
    return;
  }

  tasks.push({
    title: title,
    time: time,
    description: desc,
    completed: false,
    expanded: false
  });

  // clear inputs
  document.getElementById("taskInput").value = "";
  document.getElementById("taskTime").value = "";
  document.getElementById("taskDesc").value = "";

  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    // Header (checkbox + title + actions)
    const header = document.createElement("div");
    header.className = "task-header";

    const leftPart = document.createElement("div");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.onchange = () => toggleTask(index);

    const span = document.createElement("span");
    span.textContent = task.title;
    span.style.marginLeft = "8px";
    span.onclick = () => toggleDetails(index);

    leftPart.appendChild(checkbox);
    leftPart.appendChild(span);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";
    editBtn.onclick = (e) => {
      e.stopPropagation();
      editTask(index);
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete";
    delBtn.onclick = (e) => {
      e.stopPropagation();
      deleteTask(index);
    };

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    header.appendChild(leftPart);
    header.appendChild(actions);

    // Details (time + description)
    const details = document.createElement("div");
    details.className = "task-details";
    if (task.expanded) {
      details.style.display = "block";
    }

    details.innerHTML = `
      <p><strong>Time:</strong> ${task.time || "No deadline"}</p>
      <p><strong>Description:</strong> ${task.description || "No description"}</p>
    `;

    li.appendChild(header);
    li.appendChild(details);

    taskList.appendChild(li);
  });

  updateProgress();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function toggleDetails(index) {
  tasks[index].expanded = !tasks[index].expanded;
  renderTasks();
}

function editTask(index) {
  const newTitle = prompt("Edit task title:", tasks[index].title);
  if (newTitle !== null && newTitle.trim() !== "") {
    tasks[index].title = newTitle.trim();
  }

  const newTime = prompt("Edit task time:", tasks[index].time);
  if (newTime !== null) {
    tasks[index].time = newTime;
  }

  const newDesc = prompt("Edit description:", tasks[index].description);
  if (newDesc !== null) {
    tasks[index].description = newDesc.trim();
  }

  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function updateProgress() {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;

  const progressBar = document.getElementById("progressBar");
  const progressText = document.getElementById("progressText");

  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  progressBar.style.width = percent + "%";
  progressText.textContent = percent + "% Completed";
}
