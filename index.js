const express = require("express");
const db = require("./db");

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

app.get("/categories", async (req, res) => {
  try {
    const categories = await db.getCategories();
    res.json(categories);
  } catch (error) {
    console.error("GET /categories failed:", error);
    res.status(500).json({ error: "Could not load categories." });
  }
});

app.get("/tasks", async (req, res) => {
  try {
    const tasks = await db.getTasks();

    if (req.query.done === "true") {
      return res.json(tasks.filter((task) => task.completed === true));
    }

    res.json(tasks);
  } catch (error) {
    console.error("GET /tasks failed:", error);
    res.status(500).json({ error: "Could not load tasks." });
  }
});

app.post("/tasks", async (req, res) => {
  try {
    const body = req.body || {};
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const categoryId = Number(body.categoryId);

    if (!title || !Number.isInteger(categoryId) || categoryId <= 0) {
      return res.status(400).json({
        error: "A title and a valid categoryId are required."
      });
    }

    const task = await db.addTask(title, categoryId);
    res.status(201).json(task);
  } catch (error) {
    console.error("POST /tasks failed:", error);

    if (error.number === 547) {
      return res.status(400).json({ error: "A valid categoryId is required." });
    }

    res.status(500).json({ error: "Could not create task." });
  }
});

app.patch("/tasks/:id", async (req, res) => {
  try {
    const body = req.body || {};
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "A valid task id is required." });
    }

    if (body.completed !== undefined && typeof body.completed !== "boolean") {
      return res.status(400).json({ error: "completed must be true or false." });
    }

    const task = await db.toggleTask(id, body.completed);

    if (!task) {
      return res.status(404).json({ error: "Task not found." });
    }

    res.json(task);
  } catch (error) {
    console.error("PATCH /tasks/:id failed:", error);
    res.status(500).json({ error: "Could not update task." });
  }
});

app.delete("/tasks/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "A valid task id is required." });
    }

    const removed = await db.removeTask(id);

    if (!removed) {
      return res.status(404).json({ error: "Task not found." });
    }

    res.status(204).end();
  } catch (error) {
    console.error("DELETE /tasks/:id failed:", error);
    res.status(500).json({ error: "Could not delete task." });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
