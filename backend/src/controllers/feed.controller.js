const Post = require("../models/post.model");
const Analytics = require("../models/analytics.model");

/**
 * HOME FEED (Quora-like)
 * GET /posts/feed
 */
exports.getHomeFeed = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const posts = await Post.find({
      status: "published",
      publishedAt: { $lte: new Date() },
    })
      .populate("author", "email")
      .populate("categories", "name")
      .populate("tags", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const formattedPosts = posts.map((post) => ({
      _id: post._id,
      title: post.title,
      content: post.content,

      author: post.author.email,

      categories: post.categories.map((c) => c.name),
      tags: post.tags.map((t) => t.name),

      appearance: post.appearance,

      upvotes: post.upvotes.length,
      downvotes: post.downvotes.length,
      commentsCount: post.commentsCount,

      publishedAt: post.publishedAt,
      createdAt: post.createdAt,
    }));

    res.status(200).json({
      page,
      limit,
      posts: formattedPosts,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * CATEGORY FEED
 * GET /posts/category/:categoryId
 */
exports.getCategoryFeed = async (req, res, next) => {
  try {
    const { categoryId } = req.params;

    const posts = await Post.find({
      categories: categoryId,
      status: "published",
      publishedAt: { $lte: new Date() },
    })
      .populate("author", "email")
      .populate("categories", "name")
      .populate("tags", "name")
      .sort({ createdAt: -1 });

    const formattedPosts = posts.map((post) => ({
      _id: post._id,
      title: post.title,
      content: post.content,
      author: post.author.email,
      categories: post.categories.map((c) => c.name),
      tags: post.tags.map((t) => t.name),
      upvotes: post.upvotes.length,
      downvotes: post.downvotes.length,
      commentsCount: post.commentsCount,
      appearance: post.appearance,
      createdAt: post.createdAt,
    }));

    res.status(200).json({ posts: formattedPosts });
  } catch (error) {
    next(error);
  }
};

/**
 * TAG FEED
 * GET /posts/tag/:tagId
 */
exports.getTagFeed = async (req, res, next) => {
  try {
    const { tagId } = req.params;

    const posts = await Post.find({
      tags: tagId,
      status: "published",
      publishedAt: { $lte: new Date() },
    })
      .populate("author", "email")
      .populate("categories", "name")
      .populate("tags", "name")
      .sort({ createdAt: -1 });

    const formattedPosts = posts.map((post) => ({
      _id: post._id,
      title: post.title,
      content: post.content,
      author: post.author.email,
      categories: post.categories.map((c) => c.name),
      tags: post.tags.map((t) => t.name),
      upvotes: post.upvotes.length,
      downvotes: post.downvotes.length,
      commentsCount: post.commentsCount,
      appearance: post.appearance,
      createdAt: post.createdAt,
    }));

    res.status(200).json({ posts: formattedPosts });
  } catch (error) {
    next(error);
  }
};

/**
 * SEARCH POSTS
 * GET /posts/search?q=keyword
 */
exports.searchPosts = async (req, res, next) => {
  try {
    const { q, categoryId, tagId, sort } = req.query;

    if (!q && !categoryId && !tagId) {
      return res
        .status(400)
        .json({ error: "At least one search parameter is required" });
    }

    const query = {
      status: "published",
      publishedAt: { $lte: new Date() },
    };

    if (q) {
      query.$text = { $search: q };
    }
    if (categoryId) {
      query.categories = categoryId;
    }
    if (tagId) {
      query.tags = tagId;
    }

    let sortQuery = { createdAt: -1 };
    if (sort === "popularity") {
      sortQuery = { commentsCount: -1 };
    }

    const posts = await Post.find(query)
      .populate("author", "email")
      .populate("categories", "name")
      .populate("tags", "name")
      .sort(sortQuery);

    const formattedPosts = posts.map((post) => ({
      _id: post._id,
      title: post.title,
      content: post.content,
      author: post.author.email,
      categories: post.categories.map((c) => c.name),
      tags: post.tags.map((t) => t.name),
      upvotes: post.upvotes.length,
      downvotes: post.downvotes.length,
      commentsCount: post.commentsCount,
      createdAt: post.createdAt,
    }));

    res.status(200).json({ posts: formattedPosts });
  } catch (error) {
    next(error);
  }
};

/**
 * TRENDING POSTS
 * GET /posts/trending
 */
exports.getTrendingPosts = async (req, res, next) => {
  try {
    const last7Days = new Date();
    last7Days.setDate(last7Days.getDate() - 7);

    const posts = await Post.find({
      status: "published",
      createdAt: { $gte: last7Days },
    })
      .populate("author", "email")
      .populate("categories", "name")
      .populate("tags", "name");

    const formattedPosts = posts
      .map((post) => ({
        _id: post._id,
        title: post.title,
        content: post.content,
        author: post.author.email,
        categories: post.categories.map((c) => c.name),
        tags: post.tags.map((t) => t.name),
        upvotes: post.upvotes.length,
        downvotes: post.downvotes.length,
        commentsCount: post.commentsCount,
        createdAt: post.createdAt,
      }))
      .sort(
        (a, b) =>
          b.upvotes + b.commentsCount -
          (a.upvotes + a.commentsCount)
      )
      .slice(0, 10);

    res.status(200).json({ posts: formattedPosts });
  } catch (error) {
    next(error);
  }
};
