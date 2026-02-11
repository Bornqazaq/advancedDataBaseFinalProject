const express = require("express");
const router = express.Router();

const {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  getTopLikedPosts,
  getPopularCountries,
  getPostsPerUser,
  addTagToPost,
  removeTagFromPost,
} = require("../controllers/postController");

const { protect } = require("../middleware/authMiddleware");

// Aggregation routes
router.get("/stats/top-liked", getTopLikedPosts);
router.get("/stats/popular-countries", getPopularCountries);
router.get("/stats/posts-per-user", getPostsPerUser);

// Advanced update routes
router.put("/:id/add-tag", protect, addTagToPost);
router.put("/:id/remove-tag", protect, removeTagFromPost);

// CRUD routes
router.post("/", protect, createPost);
router.get("/", getPosts);
router.get("/:id", getPostById);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

module.exports = router;
