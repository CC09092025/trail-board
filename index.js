const express = require("express");

const app = express();
const port = 3000;

app.use(function (req, res, next) {
  console.log(req.method + " " + req.url);
  next();
});

app.use(express.static("public"));
app.use(express.json());

app.get("/hello", (req, res) => {
  res.send("Hello from Trail Board!");
});

app.get("/about", (req, res) => {
  res.json({
    name: "Carter Atkins",
    trail: "Copper Pine Loop"
  });
});

const categories = [
  { id: 1, name: "Clearing" },
  { id: 2, name: "Repair" },
  { id: 3, name: "Signage" },
  { id: 4, name: "Safety" }
];

const tasks = [];
let nextTaskId = 1;

app.get("/categories", (req, res) => {
  res.json(categories);
});

app.get("/tasks", (req, res) => {
  if (req.query.done === "true") {
    return res.json(tasks.filter((task) => task.completed));
  }

  res.json(tasks);
});

app.post("/tasks", (req, res) => {
  const body = req.body || {};
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const categoryId = Number(body.categoryId);
  const category = categories.find((item) => item.id === categoryId);

  if (!title || !category) {
    return res.status(400).json({
      error: "A title and a valid categoryId are required."
    });
  }

  const task = {
    id: nextTaskId,
    title,
    categoryId,
    completed: body.completed === true
  };

  nextTaskId += 1;
  tasks.push(task);
  res.status(201).json(task);
});

app.patch("/tasks/:id", (req, res) => {
  const body = req.body || {};
  const task = tasks.find((item) => item.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ error: "Task not found." });
  }

  if (body.completed !== undefined && typeof body.completed !== "boolean") {
    return res.status(400).json({ error: "completed must be true or false." });
  }

  task.completed = body.completed !== undefined ? body.completed : !task.completed;
  res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
  const index = tasks.findIndex((item) => item.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: "Task not found." });
  }

  tasks.splice(index, 1);
  res.status(204).end();
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
