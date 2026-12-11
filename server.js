require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON bodies
app.use(express.json());

// Bonus: custom middleware that logs every request
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// Serve the static HTML page at /
app.use(express.static(path.join(__dirname, "public")));

// GET /api -> "My Week 2 API!"
app.get("/api", (req, res) => {
  res.send("My Week 2 API!");
});

// POST /user -> accepts name and email
app.post("/user", (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }
  res.send(`Hello, ${name}!`);
});

// GET /user/:id -> "User [id] profile"
app.get("/user/:id", (req, res) => {
  res.send(`User ${req.params.id} profile`);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
