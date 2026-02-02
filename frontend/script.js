const API = "http://localhost:3000/tasks";

function loadTasks() {
  fetch(API)
    .then(res => res.json())
    .then(tasks => {
      const list = document.getElementById("taskList");
      list.innerHTML = "";
      tasks.forEach(t => {
        const li = document.createElement("li");
        li.className = t.completed ? "completed" : "";
        li.innerHTML = `
          <span onclick="toggleTask(${t.id})">${t.task}</span>
          <button onclick="deleteTask(${t.id})">X</button>
        `;
        list.appendChild(li);
      });
    });
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value.trim()) return;

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task: input.value })
  }).then(() => {
    input.value = "";
    loadTasks();
  });
}

function deleteTask(id) {
  fetch(`${API}/${id}`, { method: "DELETE" })
    .then(loadTasks);
}

function toggleTask(id) {
  fetch(`${API}/${id}`, { method: "PUT" })
    .then(loadTasks);
}

loadTasks();
