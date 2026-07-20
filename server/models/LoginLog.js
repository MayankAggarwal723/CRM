const mongoose = require("mongoose");

const loginLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, refPath: "userModel" },
    userModel: { type: String, enum: ["Admin", "Employee"] },
    employeeId: { type: String, default: "" },
    name: { type: String, default: "" },
    email: { type: String, default: "" },
    avatar: { type: String, default: "" },
    role: { type: String, default: "employee" },
    ipAddress: { type: String, default: "" },
    loginDate: { type: String, default: "" },
    loginTime: { type: String, default: "" },
    logoutDate: { type: String, default: "" },
    logoutTime: { type: String, default: "" },
    totalHours: { type: String, default: "" },
    status: { type: String, enum: ["Success", "Failed"], default: "Success" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("LoginLog", loginLogSchema);
