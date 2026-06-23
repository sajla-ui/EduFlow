console.log("Enrollment Routes File Loaded");

const express = require("express");
const Enrollment = require("../models/Enrollment");

const router = express.Router();

// Test Route
router.get("/hello", (req, res) => {
  res.send("Enrollment Route Working");
});

// Enroll Route
router.post("/enroll", async (req, res) => {
  try {
    const enrollment = await Enrollment.create(req.body);

    res.status(201).json({
      message: "Enrollment successful",
      enrollment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }

});
// Get all enrollments
router.get("/all", async (req, res) => {
  try {
    const enrollments = await Enrollment.find();
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;