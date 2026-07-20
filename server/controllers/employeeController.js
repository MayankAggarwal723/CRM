const bcrypt = require("bcryptjs");
const Employee = require("../models/Employee");

// GET /api/admin/employees  (protected: admin)
// query: search, status, role, dept, sortBy, page, rowsPerPage
const getEmployees = async (req, res) => {
  try {
    const {
      search = "", status = "All", role = "All", dept = "All",
      sortBy = "Newest", page = 1, rowsPerPage = 10,
    } = req.query;

    const filter = {};
    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { employeeId: { $regex: search, $options: "i" } },
      ];
    }
    if (status !== "All") filter.empStatus = status;
    if (role !== "All") filter.role = role;
    if (dept !== "All") filter.department = dept;

    const sortMap = {
      Newest: { createdAt: -1 },
      Oldest: { createdAt: 1 },
      "Name A-Z": { fullName: 1 },
      "Name Z-A": { fullName: -1 },
    };
    const sort = sortMap[sortBy] || { createdAt: -1 };

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limit = Math.max(1, parseInt(rowsPerPage, 10) || 10);
    const skip = (pageNum - 1) * limit;

    const [employees, total, activeCount, inactiveCount] = await Promise.all([
      Employee.find(filter).select("-password").sort(sort).skip(skip).limit(limit),
      Employee.countDocuments(filter),
      Employee.countDocuments({ empStatus: "Active" }),
      Employee.countDocuments({ empStatus: { $ne: "Active" } }),
    ]);

    const stats = [
      { label: "Total Employees", value: await Employee.countDocuments() },
      { label: "Active", value: activeCount },
      { label: "Inactive", value: inactiveCount },
    ];

    res.json({
      success: true,
      admin: req.user?.doc || {},
      stats,
      employees,
      total,
      page: pageNum,
      rowsPerPage: limit,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET /api/admin/employees/:id
const getEmployeeById = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id).select("-password");
    if (!emp) return res.status(404).json({ success: false, message: "Employee not found" });
    res.json({ success: true, employee: emp });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST /api/admin/employees  (create)
const createEmployee = async (req, res) => {
  try {
    const body = req.body;

    if (!body.loginId || !body.password || !body.email || !body.fullName || !body.employeeId) {
      return res.status(400).json({
        success: false,
        message: "employeeId, fullName, email, loginId and password are required",
      });
    }

    const exists = await Employee.findOne({
      $or: [{ email: body.email }, { loginId: body.loginId }, { employeeId: body.employeeId }],
    });
    if (exists) {
      return res.status(409).json({ success: false, message: "Employee with this email/loginId/employeeId already exists" });
    }

    const hashed = await bcrypt.hash(body.password, 10);

    const employee = await Employee.create({ ...body, password: hashed });
    const safe = employee.toObject();
    delete safe.password;

    res.status(201).json({ success: true, employee: safe });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// PUT /api/admin/employees/:id
const updateEmployee = async (req, res) => {
  try {
    const body = { ...req.body };
    if (body.password) {
      body.password = await bcrypt.hash(body.password, 10);
    } else {
      delete body.password;
    }

    const employee = await Employee.findByIdAndUpdate(req.params.id, body, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!employee) return res.status(404).json({ success: false, message: "Employee not found" });
    res.json({ success: true, employee });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// DELETE /api/admin/employees/:id
const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ success: false, message: "Employee not found" });
    res.json({ success: true, message: "Employee deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { getEmployees, getEmployeeById, createEmployee, updateEmployee, deleteEmployee };
