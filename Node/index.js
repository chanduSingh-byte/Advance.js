const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory store (replace with a database in production)
const todos = [];
let nextId = 1;

app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
  });
});  

// Get all todos
app.get("/todos", (req, res) => {
  res.status(200).json({
    success: true,
    data: todos,
  });
});

// Create a new todo
app.post("/todos", (req, res) => {
  const { title, description } = req.body ?? {};

  if (!title?.trim()) {
    return res.status(400).json({
      success: false,
      message: "Todo title is required",
    });
  }

  if (!description?.trim()) {
    return res.status(400).json({
      success: false,
      message: "Description is required",
    });
  }

  const newTodo = {
    id: nextId++,
    title: title.trim(),
    description: description.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);

  return res.status(201).json({
    success: true,
    message: "Todo created successfully",
    data: newTodo,
  });
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "This Route is not create",
  });
});

// Global error handler (catches invalid JSON and unexpected server errors)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload",
    });
  }

  console.error(err);
  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});