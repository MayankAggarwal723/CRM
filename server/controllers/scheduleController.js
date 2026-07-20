const Schedule = require("../models/Schedule");

// GET /api/employee/schedule
const getSchedule = async (req, res) => {
  try {
    const items = await Schedule.find({ employee: req.user.id }).sort({ date: 1, startTime: 1 });
    res.json({ success: true, schedule: items });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST /api/employee/schedule
const addScheduleItem = async (req, res) => {
  try {
    const item = await Schedule.create({ ...req.body, employee: req.user.id });
    res.status(201).json({ success: true, item });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// DELETE /api/employee/schedule/:id
const deleteScheduleItem = async (req, res) => {
  try {
    const item = await Schedule.findOneAndDelete({ _id: req.params.id, employee: req.user.id });
    if (!item) return res.status(404).json({ success: false, message: "Schedule item not found" });
    res.json({ success: true, message: "Deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { getSchedule, addScheduleItem, deleteScheduleItem };
