const Post = require("../models/Post");

// CREATE POST
exports.createPost = async (req, res) => {
  try {
    const { title, description, country, tags, photos } = req.body;

    const post = await Post.create({
      authorId: req.user._id,
      title,
      description,
      country,
      tags,
      photos,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL POSTS
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("authorId", "name email");
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE POST
exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "authorId",
      "name",
    );

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE POST
exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.authorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true },
    );

    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE POST
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.authorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await post.deleteOne();

    res.json({ message: "Post deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// TOP 5 MOST LIKED POSTS
exports.getTopLikedPosts = async (req, res) => {
  try {
    const posts = await Post.aggregate([
      { $sort: { likesCount: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: "users",
          localField: "authorId",
          foreignField: "_id",
          as: "author",
        },
      },
      { $unwind: "$author" },
      {
        $project: {
          title: 1,
          country: 1,
          likesCount: 1,
          "author.name": 1,
          createdAt: 1,
        },
      },
    ]);

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// MOST POPULAR COUNTRIES
exports.getPopularCountries = async (req, res) => {
  try {
    const countries = await Post.aggregate([
      {
        $group: {
          _id: "$country",
          totalPosts: { $sum: 1 },
        },
      },
      {
        $sort: { totalPosts: -1 },
      },
      {
        $project: {
          _id: 0,
          country: "$_id",
          totalPosts: 1,
        },
      },
    ]);

    res.json(countries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POSTS PER USER
exports.getPostsPerUser = async (req, res) => {
  try {
    const result = await Post.aggregate([
      {
        $group: {
          _id: "$authorId",
          totalPosts: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },
      {
        $project: {
          _id: 0,
          userName: "$user.name",
          totalPosts: 1,
        },
      },
      {
        $sort: { totalPosts: -1 },
      },
    ]);

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADD TAG TO POST ($push)
exports.addTagToPost = async (req, res) => {
  try {
    const { tag } = req.body;

    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $push: { tags: tag } },
      { new: true },
    );

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// REMOVE TAG FROM POST ($pull)
exports.removeTagFromPost = async (req, res) => {
  try {
    const { tag } = req.body;

    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $pull: { tags: tag } },
      { new: true },
    );

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
