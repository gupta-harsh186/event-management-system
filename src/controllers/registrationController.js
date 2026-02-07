const Registration = require("../models/Registration");
const Event = require("../models/Event");

// REGISTER FOR EVENT
exports.registerForEvent = async (req, res) => {
  const event = await Event.findById(req.params.eventId);
  if (!event || !event.approved) {
    return res.status(404).json({ message: "Event not available" });
  }

  const alreadyRegistered = await Registration.findOne({
    user: req.user.id,
    event: event._id
  });

  if (alreadyRegistered) {
    return res.status(400).json({ message: "Already registered" });
  }

  const count = await Registration.countDocuments({ event: event._id });
  if (count >= event.capacity) {
    return res.status(400).json({ message: "Event full" });
  }

  await Registration.create({
    user: req.user.id,
    event: event._id
  });

  res.json({ message: "Registered successfully" });
};

// CANCEL REGISTRATION
exports.cancelRegistration = async (req, res) => {
  await Registration.findOneAndDelete({
    user: req.user.id,
    event: req.params.eventId
  });

  res.json({ message: "Registration cancelled" });
};
