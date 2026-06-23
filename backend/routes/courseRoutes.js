console.log("Course Routes File Loaded");
const express = require("express");
const Course = require("../models/Course");

const router = express.Router();
router.get("/hello", (req, res) => {
  res.send("Course Route Works");
});

// Create Course
router.post("/create", async (req, res) => {
  try {
    const course = await Course.create(req.body);

    res.status(201).json({
      message: "Course created successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Get All Courses
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();

    res.json(courses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;