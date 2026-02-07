const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: Date,
  location: String,
  capacity: Number,
  approved: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("Event", eventSchema);
