const Event = require("../models/Event");

// ADMIN: Create Event
exports.createEvent = async (req, res) => {
  const event = await Event.create(req.body);
  res.status(201).json(event);
};

// ADMIN: Approve Event
exports.approveEvent = async (req, res) => {
  const event = await Event.findByIdAndUpdate(
    req.params.id,
    { approved: true },
    { new: true }
  );
  res.json(event);
};

// USER: View Approved Events
exports.getApprovedEvents = async (req, res) => {
  const events = await Event.find({ approved: true });
  res.json(events);
};

// ADMIN: Delete Event
exports.deleteEvent = async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ message: "Event deleted" });
};
