const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect("mongodb://127.0.0.1:27017/melodify")
  .then(() => console.log("✅ MongoDB connected — melodify database"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

const songRoutes = require("./routes/songRoutes");
app.use("/songs", songRoutes);

app.get("/", (req, res) => {
  res.json({ status: "running", message: "Melodify Backend 🎵" });
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
