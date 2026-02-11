const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
    tags: [
      {
        type: String,
      },
    ],
    photos: [
      {
        type: String,
      },
    ],
    likesCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

// Compound index
postSchema.index({ country: 1, createdAt: -1 });

module.exports = mongoose.model("Post", postSchema);
