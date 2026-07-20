const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../config/multer");
const { getDocuments, uploadDocument, deleteDocument } = require("../controllers/documentController");

const router = express.Router();

router.use(protect, authorize("employee"));

router.get("/", getDocuments);
router.post("/upload", upload.single("file"), uploadDocument);
router.delete("/:id", deleteDocument);

module.exports = router;
