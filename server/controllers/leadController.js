const Lead = require("../models/Lead");

// GET /api/leads
const getLeads = async (req, res) => {
  try {
    const {
      search = "", status = "All", page = 1,
      rowsPerPage, limit,
    } = req.query;

    const filter = {};
    if (search) {
      filter.$or = [
        { customer: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { leadId: { $regex: search, $options: "i" } },
      ];
    }
    if (status !== "All") filter.status = status;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const perPage = Math.max(1, parseInt(rowsPerPage || limit, 10) || 10);

    const [leads, total, totalLeads, newLeads, followUps, converted, lost] = await Promise.all([
      Lead.find(filter)
        .populate("employee", "fullName email")
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * perPage)
        .limit(perPage),
      Lead.countDocuments(filter),
      Lead.countDocuments(),
      Lead.countDocuments({ status: "New" }),
      Lead.countDocuments({ status: "Follow-Up" }),
      Lead.countDocuments({ status: "Converted" }),
      Lead.countDocuments({ status: "Lost" }),
    ]);

    res.json({
      success: true,
      data: {
        leads,
        total,
        page: pageNum,
        rowsPerPage: perPage,
        stats: { totalLeads, newLeads, followUps, converted, lost },
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST /api/leads
const createLead = async (req, res) => {
  try {
    const count = await Lead.countDocuments();
    const leadId = req.body.leadId || `LD-${String(count + 1).padStart(4, "0")}`;
    const now = new Date();
    const lead = await Lead.create({
      ...req.body,
      leadId,
      createdOn: req.body.createdOn || now.toLocaleDateString("en-IN"),
      createdTime: req.body.createdTime || now.toLocaleTimeString("en-IN"),
    });
    res.status(201).json({ success: true, lead });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// PUT /api/leads/:id
const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!lead) return res.status(404).json({ success: false, message: "Lead not found" });
    res.json({ success: true, lead });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// DELETE /api/leads/:id
const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: "Lead not found" });
    res.json({ success: true, message: "Lead deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { getLeads, createLead, updateLead, deleteLead };
