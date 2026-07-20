const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    leadId: { type: String, required: true, unique: true, trim: true },
    customer: { type: String, required: true, trim: true },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    location: { type: String, default: "" },
    leadSource: { type: String, default: "" },
    status: { type: String, default: "New" },
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee" },
    joinedLabel: { type: String, default: "" },
    joinedColor: { type: String, default: "" },
    joinedTime: { type: String, default: "" },
    createdOn: { type: String, default: "" },
    createdTime: { type: String, default: "" },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);
