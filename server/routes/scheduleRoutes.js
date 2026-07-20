const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { getSchedule, addScheduleItem, deleteScheduleItem } = require("../controllers/scheduleController");

const router = express.Router();

router.use(protect, authorize("employee"));

router.get("/", getSchedule);
router.post("/", addScheduleItem);
router.delete("/:id", deleteScheduleItem);

module.exports = router;
