const Task = require("../models/Task");

const buildFilter = (query, employeeId) => {
  const { search = "", status = "All", priority = "All" } = query;
  const filter = {};
  if (employeeId) filter.assignedTo = employeeId;
  if (search) filter.name = { $regex: search, $options: "i" };
  if (status !== "All") filter.status = status;
  if (priority !== "All") filter.priority = priority;
  return filter;
};

// GET /api/tasks  (admin - all tasks)
const getTasks = async (req, res) => {
  try {
    const { page = 1, rowsPerPage = 20 } = req.query;
    const filter = buildFilter(req.query);
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limit = Math.max(1, parseInt(rowsPerPage, 10) || 20);

    const [tasks, total] = await Promise.all([
      Task.find(filter)
        .populate("assignedTo", "fullName email department")
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limit)
        .limit(limit),
      Task.countDocuments(filter),
    ]);

    res.json({ success: true, tasks, total, page: pageNum, rowsPerPage: limit });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET /api/employee/tasks  (employee - own tasks only)
const getMyTasks = async (req, res) => {
  try {
    const filter = buildFilter(req.query, req.user.id);
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, tasks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST /api/tasks  (admin - create + assign)
const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({ success: true, task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// PUT /api/tasks/:id  (admin - full update)
const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, task });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// PUT /api/employee/tasks/:id  (employee - can only update own task, e.g. status)
const updateMyTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, assignedTo: req.user.id });
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    if (req.body.status) {
      task.status = req.body.status;
      task.timeline.push({ note: `Status changed to ${req.body.status}`, status: req.body.status });
    }
    await task.save();
    res.json({ success: true, task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { getTasks, getMyTasks, createTask, updateTask, updateMyTask, deleteTask };
