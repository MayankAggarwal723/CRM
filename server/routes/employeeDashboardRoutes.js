const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { getEmployeeDashboard } = require("../controllers/dashboardController");

const router = express.Router();

router.get("/", protect, authorize("employee"), getEmployeeDashboard);

module.exports = router;
