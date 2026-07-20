const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Employee = require("../models/Employee");
const LoginLog = require("../models/LoginLog");

const signToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const nowParts = () => {
  const d = new Date();
  return {
    date: d.toLocaleDateString("en-IN"),
    time: d.toLocaleTimeString("en-IN"),
  };
};

// POST /api/auth/login  { loginId, password, role }
const login = async (req, res) => {
  try {
    const { loginId, password, role } = req.body;

    if (!loginId || !password || !role) {
      return res.status(400).json({ success: false, message: "loginId, password and role are required" });
    }

    const Model = role === "admin" ? Admin : role === "employee" ? Employee : null;
    if (!Model) {
      return res.status(400).json({ success: false, message: "Invalid role" });
    }

    const user = await Model.findOne({
      $or: [{ loginId }, { email: loginId.toLowerCase() }],
    });

    const { date, time } = nowParts();
    const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "";

    if (!user) {
      if (role === "employee") {
        await LoginLog.create({
          employeeId: loginId, name: loginId, ipAddress: ip,
          loginDate: date, loginTime: time, status: "Failed", role,
        });
      }
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      if (role === "employee") {
        await LoginLog.create({
          userId: user._id, userModel: "Employee", employeeId: user.employeeId,
          name: user.fullName, email: user.email, ipAddress: ip,
          loginDate: date, loginTime: time, status: "Failed", role,
        });
      }
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = signToken(user._id, role);

    if (role === "employee") {
      await LoginLog.create({
        userId: user._id, userModel: "Employee", employeeId: user.employeeId,
        name: user.fullName, email: user.email, ipAddress: ip,
        loginDate: date, loginTime: time, status: "Success", role,
      });
    }

    const publicUser =
      role === "admin"
        ? { id: user._id, name: user.name, email: user.email, role: "admin" }
        : {
            id: user._id,
            name: user.fullName,
            email: user.email,
            employeeId: user.employeeId,
            department: user.department,
            role: "employee",
          };

    return res.json({ success: true, token, user: publicUser });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST /api/auth/logout  (protected) - records logout time on the latest open log
const logout = async (req, res) => {
  try {
    if (req.user?.role === "employee") {
      const { date, time } = nowParts();
      const lastLog = await LoginLog.findOne({
        userId: req.user.id,
        logoutTime: "",
      }).sort({ createdAt: -1 });

      if (lastLog) {
        lastLog.logoutDate = date;
        lastLog.logoutTime = time;
        await lastLog.save();
      }
    }
    return res.json({ success: true, message: "Logged out" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET /api/auth/me  (protected)
const me = async (req, res) => {
  return res.json({ success: true, user: req.user.doc, role: req.user.role });
};

module.exports = { login, logout, me };
