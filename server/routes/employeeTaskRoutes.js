const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { getMyTasks, updateMyTask } = require("../controllers/taskController");

const router = express.Router();

router.use(protect, authorize("employee"));

router.get("/", getMyTasks);
router.put("/:id", updateMyTask);

module.exports = router;
