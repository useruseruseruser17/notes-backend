const express = require("express");
const router = express.Router();
const Note = require("../models/Note");

// Add a note
router.post("/", async (req, res) => {
  try {
    const { content } = req.body;
    const expiresAt = new Date(Date.now() + 12 * 24 * 60 * 60 * 1000); // 12 days
    const note = new Note({ content, expiresAt });
    await note.save();
    res.json(note);
  } catch (err) {
    res.status(500).json({ error: "Failed to add note" });
  }
});

// Get active notes
router.get("/", async (req, res) => {
  try {
    const now = new Date();
    const notes = await Note.find({ expiresAt: { $gt: now } }).sort("-createdAt");
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

// Get history
router.get("/history", async (req, res) => {
  try {
    const now = new Date();
    const notes = await Note.find({ expiresAt: { $lte: now } }).sort("-createdAt");
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch history" });
  }
});

module.exports = router;
