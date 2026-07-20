const Document = require("../models/Document");

// GET /api/employee/documents
const getDocuments = async (req, res) => {
  try {
    const docs = await Document.find({ owner: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, documents: docs });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST /api/employee/documents/upload  (multipart/form-data, field name: file)
const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    const sizeKb = (req.file.size / 1024).toFixed(1) + " KB";
    const doc = await Document.create({
      owner: req.user.id,
      name: req.file.originalname,
      size: sizeKb,
      fileUrl: `/uploads/${req.file.filename}`,
      mimeType: req.file.mimetype,
      uploadedDate: new Date().toLocaleDateString("en-IN"),
    });
    res.status(201).json({ success: true, document: doc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// DELETE /api/employee/documents/:id
const deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    if (!doc) return res.status(404).json({ success: false, message: "Document not found" });
    res.json({ success: true, message: "Document deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { getDocuments, uploadDocument, deleteDocument };
