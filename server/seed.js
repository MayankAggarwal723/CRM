// One-time seed script: creates the first Admin user + a couple of demo employees.
// Run with:  node seed.js
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("./models/Admin");
const Employee = require("./models/Employee");

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB for seeding...");

  const adminExists = await Admin.findOne({ loginId: "admin" });
  if (!adminExists) {
    const hashed = await bcrypt.hash("Admin@123", 10);
    await Admin.create({
      name: "Admin User",
      email: "admin@ynrs.com",
      loginId: "admin",
      password: hashed,
    });
    console.log("✅ Created admin  ->  loginId: admin | password: Admin@123");
  } else {
    console.log("Admin already exists, skipping.");
  }

  const empExists = await Employee.findOne({ loginId: "emp001" });
  if (!empExists) {
    const hashed = await bcrypt.hash("Employee@123", 10);
    await Employee.create({
      employeeId: "EMP001",
      fullName: "Demo Employee",
      email: "employee@ynrs.com",
      department: "Sales",
      role: "Sales Executive",
      empStatus: "Active",
      dateOfJoining: new Date(),
      loginId: "emp001",
      password: hashed,
    });
    console.log("✅ Created employee  ->  loginId: emp001 | password: Employee@123");
  } else {
    console.log("Demo employee already exists, skipping.");
  }

  console.log("Seeding complete.");
  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
