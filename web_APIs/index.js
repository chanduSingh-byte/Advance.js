const express = require("express");
const app = express();

app.get("/api/user", async (req, res) => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    const data = await response.json();

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch user",
      error: error.message,
    });
  }
});
app.listen(3000, "0.0.0.0", () => {
  console.log("Server running at http://localhost:3000");
});
