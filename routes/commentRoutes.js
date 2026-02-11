const express = require("express");
const router = express.Router();
const {
  createComment,
  getCommentsByPost,
  deleteComment,
} = require("../controllers/commentController");

const { protect } = require("../middleware/authMiddleware");

// Create comment
router.post("/:postId/comments", protect, createComment);

// Get comments of a post
router.get("/:postId/comments", getCommentsByPost);

// Delete comment
router.delete("/comment/:id", protect, deleteComment);

module.exports = router;
