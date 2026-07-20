const LoginLog = require("../models/LoginLog");

// GET /api/logs  (admin)
const getLogs = async (req, res) => {
  try {
    const { search = "", page = 1, rowsPerPage = 20 } = req.query;
    const filter = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { employeeId: { $regex: search, $options: "i" } },
      ];
    }
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limit = Math.max(1, parseInt(rowsPerPage, 10) || 20);

    const [logs, total] = await Promise.all([
      LoginLog.find(filter).sort({ createdAt: -1 }).skip((pageNum - 1) * limit).limit(limit),
      LoginLog.countDocuments(filter),
    ]);

    res.json({ success: true, logs, total, page: pageNum, rowsPerPage: limit });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { getLogs };
