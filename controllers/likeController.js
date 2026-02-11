const Like = require("../models/Like");
const Post = require("../models/Post");

// LIKE POST
exports.likePost = async (req, res) => {
  try {
    const postId = req.params.postId;
    const userId = req.user._id;

    // check if already liked
    const existingLike = await Like.findOne({ postId, userId });
    if (existingLike) {
      return res.status(400).json({ message: "Already liked" });
    }

    await Like.create({ postId, userId });

    // increment likesCount
    await Post.findByIdAndUpdate(postId, { $inc: { likesCount: 1 } });

    res.json({ message: "Post liked" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UNLIKE POST
exports.unlikePost = async (req, res) => {
  try {
    const postId = req.params.postId;
    const userId = req.user._id;

    const like = await Like.findOneAndDelete({ postId, userId });

    if (!like) {
      return res.status(400).json({ message: "Like not found" });
    }

    await Post.findByIdAndUpdate(postId, { $inc: { likesCount: -1 } });

    res.json({ message: "Post unliked" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
