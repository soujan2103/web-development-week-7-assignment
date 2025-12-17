const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const DB_FILE = "tasks.json";

// helper functions
function readTasks() {
  return JSON.parse(fs.readFileSync(DB_FILE));
}

function writeTasks(tasks) {
  fs.writeFileSync(DB_FILE, JSON.stringify(tasks, null, 2));
}

// GET all tasks
app.get("/tasks", (req, res) => {
  res.json(readTasks());
});

// ADD task
app.post("/tasks", (req, res) => {
  const tasks = readTasks();
  const newTask = {
    id: Date.now(),
    text: req.body.text
  };
  tasks.push(newTask);
  writeTasks(tasks);
  res.json(newTask);
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const tasks = readTasks().filter(t => t.id !== id);
  writeTasks(tasks);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log("Backend running on http://localhost:5000");
});
