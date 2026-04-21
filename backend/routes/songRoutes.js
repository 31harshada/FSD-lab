const express = require("express");
const router = express.Router();
const Song = require("../models/Song");

// CREATE
router.post("/add", async (req, res) => {
  try {
    const song = new Song(req.body);
    await song.save();
    res.status(201).json({ message: "Song added", song });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ ALL
router.get("/view", async (req, res) => {
  try {
    const songs = await Song.find().sort({ createdAt: -1 });
    res.json(songs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put("/update/:id", async (req, res) => {
  try {
    const song = await Song.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!song) return res.status(404).json({ error: "Song not found" });
    res.json({ message: "Song updated", song });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE
router.delete("/delete/:id", async (req, res) => {
  try {
    const song = await Song.findByIdAndDelete(req.params.id);
    if (!song) return res.status(404).json({ error: "Song not found" });
    res.json({ message: "Song deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
