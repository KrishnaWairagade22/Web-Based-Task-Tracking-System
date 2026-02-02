const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
const PORT = 3000;
const FILE = "./tasks.json";

app.use(cors());
app.use(express.json());

// Read tasks safely
function getTasks() {
  try {
    return JSON.parse(fs.readFileSync(FILE, "utf-8"));
  } catch {
    return [];
  }
}

// Write tasks safely
function saveTasks(tasks) {
  fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
}

// GET all tasks
app.get("/tasks", (req, res) => {
  res.json(getTasks());
});

// ADD task
app.post("/tasks", (req, res) => {
  const tasks = getTasks();
  tasks.push({
    id: Date.now(),
    task: req.body.task,
    completed: false
  });
  saveTasks(tasks);
  res.status(201).json({ message: "Task added" });
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  const tasks = getTasks().filter(
    t => t.id !== Number(req.params.id)
  );
  saveTasks(tasks);
  res.json({ message: "Task deleted" });
});

// TOGGLE task
app.put("/tasks/:id", (req, res) => {
  const tasks = getTasks();
  const task = tasks.find(
    t => t.id === Number(req.params.id)
  );
  if (task) task.completed = !task.completed;
  saveTasks(tasks);
  res.json({ message: "Task updated" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
