const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    employeeId: { type: String, required: true, unique: true, trim: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    contactNo: { type: String, trim: true },
    dob: { type: Date },
    gender: { type: String, enum: ["Male", "Female", "Other", ""], default: "" },
    maritalStatus: { type: String, default: "" },
    nationality: { type: String, default: "" },
    address: { type: String, default: "" },
    city: { type: String, default: "" },
    state: { type: String, default: "" },
    pinCode: { type: String, default: "" },
    department: { type: String, default: "" },
    role: { type: String, default: "" }, // job title/designation
    reportingManager: { type: String, default: "" },
    dateOfJoining: { type: Date },
    employmentType: { type: String, default: "" },
    salary: { type: Number, default: 0 },
    experience: { type: String, default: "" },
    empStatus: { type: String, enum: ["Active", "Inactive", "On Leave"], default: "Active" },
    photo: { type: String, default: "" }, // stored file path / URL
    loginId: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true }, // bcrypt hash
    role_type: { type: String, default: "employee", enum: ["employee"] },
    theme: { type: String, default: "light" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Employee", employeeSchema);
