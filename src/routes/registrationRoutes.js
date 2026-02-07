const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");
const {
  registerForEvent,
  cancelRegistration
} = require("../controllers/registrationController");

// USER registers for an event
router.post("/:eventId", auth, registerForEvent);

// USER cancels registration
router.delete("/:eventId", auth, cancelRegistration);

module.exports = router;
