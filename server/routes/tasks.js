const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const filePath = path.join(
  __dirname,
  "../data/tasks.json"
);

// GET ALL TASKS
router.get("/", (req, res) => {
  const data = fs.readFileSync(filePath);

  const tasks = JSON.parse(data);

  res.json(tasks);
});

// ADD TASK
router.post("/", (req, res) => {
  const data = fs.readFileSync(filePath);

  const tasks = JSON.parse(data);

  const { title, description, dueDate } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Title is required"
    });
  }

  const newTask = {
    id: Date.now(),
    title,
    description: description || "",
    dueDate: dueDate || "",
    completed: false,
    createdAt: new Date()
  };

  tasks.push(newTask);

  fs.writeFileSync(
    filePath,
    JSON.stringify(tasks, null, 2)
  );

  res.status(201).json(newTask);
});
// UPDATE TASK

router.put("/:id", (req, res) => {

  const data = fs.readFileSync(filePath);

  const tasks = JSON.parse(data);

  const taskId = Number(req.params.id);

  const taskIndex = tasks.findIndex(
    task => task.id === taskId
  );

  if (taskIndex === -1) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    ...req.body
  };

  fs.writeFileSync(
    filePath,
    JSON.stringify(tasks, null, 2)
  );

  res.json(tasks[taskIndex]);

});
// DELETE TASK

router.delete("/:id", (req, res) => {

  const data = fs.readFileSync(filePath);

  const tasks = JSON.parse(data);

  const taskId = Number(req.params.id);

  const filteredTasks = tasks.filter(
    task => task.id !== taskId
  );

  fs.writeFileSync(
    filePath,
    JSON.stringify(filteredTasks, null, 2)
  );

  res.json({
    message: "Task deleted successfully"
  });

});
module.exports = router;