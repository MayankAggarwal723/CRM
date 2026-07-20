const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
    title: { type: String, required: true },
    subtitle: { type: String, default: "" },
    type: { type: String, default: "meeting" },
    icon: { type: String, default: "" },
    date: { type: String, required: true },
    startTime: { type: String, default: "" },
    endTime: { type: String, default: "" },
    location: { type: String, default: "" },
    locationIsLink: { type: Boolean, default: false },
    path: { type: String, default: "" },
    status: { type: String, default: "Upcoming" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Schedule", scheduleSchema);
