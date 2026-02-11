const express = require("express");
const router = express.Router();
const { likePost, unlikePost } = require("../controllers/likeController");
const { protect } = require("../middleware/authMiddleware");

router.post("/:postId/like", protect, likePost);
router.delete("/:postId/unlike", protect, unlikePost);

module.exports = router;
