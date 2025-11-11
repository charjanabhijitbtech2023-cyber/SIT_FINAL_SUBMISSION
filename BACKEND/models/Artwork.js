// models/Artwork.js
const mongoose = require("mongoose");

const artworkSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
    },
    description: {
      type: String,
    },
    imageUrl: {
      type: String,
      required: [true, "Image URL is required"],
    },
    artist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

const Artwork = mongoose.model("Artwork", artworkSchema);
module.exports = Artwork;
