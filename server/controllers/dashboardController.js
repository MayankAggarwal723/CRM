const Employee = require("../models/Employee");
const Lead = require("../models/Lead");
const Task = require("../models/Task");

// GET /api/dashboard  (admin)
const getAdminDashboard = async (req, res) => {
  try {
    const [totalEmployees, activeEmployees, totalLeads, totalTasks, recentLeads, leadsBySource] =
      await Promise.all([
        Employee.countDocuments(),
        Employee.countDocuments({ empStatus: "Active" }),
        Lead.countDocuments(),
        Task.countDocuments(),
        Lead.find().sort({ createdAt: -1 }).limit(5),
        Lead.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      ]);

    const stats = [
      { label: "Total Employees", value: totalEmployees },
      { label: "Active Employees", value: activeEmployees },
      { label: "Total Leads", value: totalLeads },
      { label: "Total Tasks", value: totalTasks },
    ];

    const leadStatus = leadsBySource.map((g) => ({ status: g._id || "Unknown", count: g.count }));

    // Simple 7-day chart of leads created, based on createdAt
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    const chartAgg = await Lead.aggregate([
      { $match: { createdAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);
    const chartData = chartAgg.map((c) => ({ date: c._id, leads: c.count }));

    const performers = await Task.aggregate([
      { $match: { status: "Completed" } },
      { $group: { _id: "$assignedTo", completed: { $sum: 1 } } },
      { $sort: { completed: -1 } },
      { $limit: 5 },
      {
        $lookup: { from: "employees", localField: "_id", foreignField: "_id", as: "employee" },
      },
      { $unwind: { path: "$employee", preserveNullAndEmptyArrays: true } },
      { $project: { name: "$employee.fullName", completed: 1 } },
    ]);

    res.json({
      success: true,
      admin: req.user?.doc || {},
      stats,
      chartData,
      leadStatus,
      performers,
      recentLeads,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET /api/employee/dashboard
const getEmployeeDashboard = async (req, res) => {
  try {
    const employeeId = req.user.id;
    const [totalTasks, pendingTasks, completedTasks, myTasks] = await Promise.all([
      Task.countDocuments({ assignedTo: employeeId }),
      Task.countDocuments({ assignedTo: employeeId, status: { $in: ["Pending", "In Progress"] } }),
      Task.countDocuments({ assignedTo: employeeId, status: "Completed" }),
      Task.find({ assignedTo: employeeId }).sort({ dueDate: 1 }).limit(5),
    ]);

    res.json({
      success: true,
      employee: req.user.doc,
      stats: [
        { label: "Total Tasks", value: totalTasks },
        { label: "Pending", value: pendingTasks },
        { label: "Completed", value: completedTasks },
      ],
      upcomingTasks: myTasks,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { getAdminDashboard, getEmployeeDashboard };
