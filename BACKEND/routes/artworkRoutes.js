// routes/artworkRoutes.js
const express = require("express");
const router = express.Router();

// Import functions correctly
const {
  getArtworks,
  addArtwork,
  deleteArtwork,
} = require("../controllers/artworkController");

// Import middleware correctly
const { protect } = require("../middleware/authMiddleware");

// Routes
router.get("/", getArtworks);
router.post("/", protect, addArtwork);
router.delete("/:id", protect, deleteArtwork);

module.exports = router;

