// controllers/artworkController.js
const Artwork = require("../models/Artwork");

// Get all artworks
const getArtworks = async (req, res) => {
  try {
    const artworks = await Artwork.find().populate("artist", "name email");
    res.json(artworks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add artwork
const addArtwork = async (req, res) => {
  const { title, description, imageUrl } = req.body;

  try {
    const artwork = await Artwork.create({
      title,
      description,
      imageUrl,
      artist: req.user._id,
    });
    res.status(201).json(artwork);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete artwork
const deleteArtwork = async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id);
    if (!artwork) return res.status(404).json({ message: "Artwork not found" });

    if (artwork.artist.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized to delete" });
    }

    await artwork.deleteOne();
    res.json({ message: "Artwork removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getArtworks, addArtwork, deleteArtwork };
