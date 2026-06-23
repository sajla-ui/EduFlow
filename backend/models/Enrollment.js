const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema({
  studentEmail: {
    type: String,
    required: true,
  },

  courseTitle: {
    type: String,
    required: true,
  },

  enrolledAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Enrollment", enrollmentSchema);