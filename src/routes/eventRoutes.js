const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");
const { isAdmin } = require("../middlewares/roleMiddleware");

const {
  createEvent,
  approveEvent,
  getApprovedEvents,
  deleteEvent
} = require("../controllers/eventController");

router.get("/", auth, getApprovedEvents);
router.post("/", auth, isAdmin, createEvent);
router.put("/approve/:id", auth, isAdmin, approveEvent);
router.delete("/:id", auth, isAdmin, deleteEvent);

module.exports = router;
