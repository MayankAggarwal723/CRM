const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Employee = require("../models/Employee");

// Verifies the JWT and attaches req.user = { id, role, doc }
const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.split(" ")[1] : null;

    if (!token) {
      return res.status(401).json({ success: false, message: "Not authorized, no token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const Model = decoded.role === "admin" ? Admin : Employee;
    const doc = await Model.findById(decoded.id).select("-password");

    if (!doc) {
      return res.status(401).json({ success: false, message: "User no longer exists" });
    }

    req.user = { id: decoded.id, role: decoded.role, doc };
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Not authorized, invalid token" });
  }
};

// Usage: authorize("admin") or authorize("admin", "employee")
const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, message: "Forbidden: insufficient permissions" });
  }
  next();
};

module.exports = { protect, authorize };
