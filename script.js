// Load existing tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Function to add a new task
function addTask() {
  const taskName = document.getElementById("taskName").value.trim();
  const taskNotes = document.getElementById("taskNotes").value.trim();
  const taskDate = document.getElementById("taskDate").value;
  const taskPriority = document.getElementById("taskPriority").value || "Low";

  if (taskName === "" || taskDate === "") {
    alert("⚠️ Please enter a task and date!");
    return;
  }

  tasks.push({ 
    name: taskName, 
    notes: taskNotes, 
    priority: taskPriority, 
    date: taskDate, 
    done: false 
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));

  // Clear input fields
  document.getElementById("taskName").value = "";
  document.getElementById("taskNotes").value = "";
  document.getElementById("taskDate").value = "";
  document.getElementById("taskPriority").value = "Low";

  displayTasks();
}

// Function to toggle task done/undo
function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

// Function to delete a task
function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

// Function to display all tasks
function displayTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";
  let completed = 0;

  tasks.forEach((task, index) => {
    if (task.done) completed++;

    // Set color based on priority
    let priorityColor;
    if (task.priority === "High") priorityColor = "#e63946"; // red
    else if (task.priority === "Medium") priorityColor = "#f1c40f"; // yellow
    else priorityColor = "#4caf50"; // green

    const li = document.createElement("li");
    li.innerHTML = `
      <span style="text-decoration:${task.done ? 'line-through' : 'none'}; color:${task.done ? '#888' : '#000'}">
        <b style="color:${priorityColor}">[${task.priority}]</b> ${task.name} - 📅 ${task.date}
        ${task.notes ? `<br><small>📝 ${task.notes}</small>` : ''}
      </span>
      <div>
        <button onclick="toggleTask(${index})">${task.done ? "Undo" : "Done"}</button>
        <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  // Update progress bar
  const progress = tasks.length ? (completed / tasks.length) * 100 : 0;
  document.getElementById("progressFill").style.width = progress + "%";
}

// Display tasks on page load
displayTasks();
