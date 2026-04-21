const mongoose = require("mongoose");

const SongSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    artist: { type: String, required: true },
    album: { type: String, default: "" },
    duration: { type: String, default: "" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Song", SongSchema);
