const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { getLeads, createLead, updateLead, deleteLead } = require("../controllers/leadController");

const router = express.Router();

router.use(protect, authorize("admin"));

router.get("/", getLeads);
router.post("/", createLead);
router.put("/:id", updateLead);
router.delete("/:id", deleteLead);

module.exports = router;
