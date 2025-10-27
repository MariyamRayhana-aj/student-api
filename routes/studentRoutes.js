const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const dataPath = path.join(__dirname, "../data/students.json");

// GET all students
router.get("/", (req, res) => {
  try {
    const data = fs.readFileSync(dataPath, "utf-8");
    const students = JSON.parse(data);
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: "Failed to read students data" });
  }
});

// POST add new student
router.post("/", (req, res) => {
  try {
    const { name, age, course, year, status } = req.body;

    if (!name || !course || !year) {
      return res.status(400).json({ error: "Name, course, and year are required" });
    }

    if (isNaN(age) || age <= 0) {
      return res.status(400).json({ error: "Age must be a number greater than 0" });
    }

    const data = fs.readFileSync(dataPath, "utf-8");
    const students = JSON.parse(data);

    const newStudent = {
      id: Date.now(),
      name,
      age,
      course,
      year,
      status: status || "active",
    };

    students.push(newStudent);
    fs.writeFileSync(dataPath, JSON.stringify(students, null, 2));

    res.status(201).json(newStudent);
  } catch (error) {
    res.status(500).json({ error: "Failed to add student" });
  }
});

module.exports = router;
