// server.js

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

// Load environment variables from .env file
dotenv.config();

const app = express();

// Middleware setup
app.use(cors());
app.use(express.json());

// Test route (optional, to check server)
app.get("/", (req, res) => {
  res.send("🎨 Art Portfolio API is running successfully!");
});

// Import routes
const authRoutes = require("./routes/authRoutes");
const artworkRoutes = require("./routes/artworkRoutes");

// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/artworks", artworkRoutes);

// Check if MongoDB URI is loaded correctly
console.log("Mongo URI:", process.env.MONGO_URI);

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) =>
    console.log("❌ MongoDB connection failed:", err.message)
  );

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
