require("dotenv").config();

const path = require("path");
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const leadRoutes = require("./routes/leadRoutes");
const taskRoutes = require("./routes/taskRoutes");
const employeeTaskRoutes = require("./routes/employeeTaskRoutes");
const logRoutes = require("./routes/logRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const employeeDashboardRoutes = require("./routes/employeeDashboardRoutes");
const settingsRoutes = require("./routes/settingsRoutes");
const documentRoutes = require("./routes/documentRoutes");
const scheduleRoutes = require("./routes/scheduleRoutes");

const app = express();

// Database Connection
connectDB();

// Middleware
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "*", credentials: true }));
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin/employees", employeeRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/employee/tasks", employeeTaskRoutes);
app.use("/api/logs", logRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/employee/dashboard", employeeDashboardRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/employee/documents", documentRoutes);
app.use("/api/employee/schedule", scheduleRoutes);

app.get("/", (req, res) => {
  res.send("YNRS CRM Backend Running...");
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`🚀 Server Running On Port ${PORT}`);
});
