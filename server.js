const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const studentRoutes = require("./routes/studentRoutes");
app.use("/api/students", studentRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Student API is running successfully!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
