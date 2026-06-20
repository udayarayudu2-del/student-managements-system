const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: String,
    rollNo: String,
    course: String,
    year: Number
});

module.exports = mongoose.model("Student", studentSchema);