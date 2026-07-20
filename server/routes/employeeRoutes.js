const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const {
  getEmployees, getEmployeeById, createEmployee, updateEmployee, deleteEmployee,
} = require("../controllers/employeeController");

const router = express.Router();

router.use(protect, authorize("admin"));

router.get("/", getEmployees);
router.get("/:id", getEmployeeById);
router.post("/", createEmployee);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);

module.exports = router;
