const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");
const Employee = require("../models/Employee");

// GET /api/settings  (protected - works for both admin & employee)
const getSettings = async (req, res) => {
  res.json({ success: true, role: req.user.role, profile: req.user.doc });
};

// PUT /api/settings  (protected - update own profile; password change optional)
const updateSettings = async (req, res) => {
  try {
    const Model = req.user.role === "admin" ? Admin : Employee;
    const body = { ...req.body };

    if (body.newPassword) {
      const current = await Model.findById(req.user.id);
      const match = await bcrypt.compare(body.currentPassword || "", current.password);
      if (!match) {
        return res.status(400).json({ success: false, message: "Current password is incorrect" });
      }
      body.password = await bcrypt.hash(body.newPassword, 10);
    }
    delete body.newPassword;
    delete body.currentPassword;
    delete body.role;
    delete body.loginId;

    const updated = await Model.findByIdAndUpdate(req.user.id, body, {
      new: true,
      runValidators: true,
    }).select("-password");

    res.json({ success: true, profile: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { getSettings, updateSettings };
