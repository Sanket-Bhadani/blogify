const Post = require("../models/post.model");
const Comment = require("../models/comment.model");
const Analytics = require("../models/analytics.model");
const Tag = require("../models/tag.model");
const Category = require("../models/category.model");

/* -------------------- CREATE POST -------------------- */
exports.createPost = async (req, res, next) => {
    try {
        const {
            title,
            content,
            categories = [],
            tags = [],
            media = [],
            appearance,
            status = "draft",
            publishedAt,
        } = req.body;

        if (!title || !content) {
            return res
                .status(400)
                .json({ error: "Title and content are required" });
        }

        /* ------------------ TAG RESOLUTION ------------------ */
        const resolvedTags = await Promise.all(
            tags.map(async (name) => {
                let tag = await Tag.findOne({ name });

                if (!tag) {
                    tag = await Tag.create({ name });
                }

                return tag._id;
            })
        );

        /* ---------------- CATEGORY RESOLUTION ---------------- */
        const resolvedCategories = await Promise.all(
            categories.map(async (name) => {
                let category = await Category.findOne({ name });

                if (!category) {
                    category = await Category.create({ name });
                }

                return category._id;
            })
        );

        /* ------------------ POST CREATION ------------------ */
        const postData = {
            title,
            content,
            categories: resolvedCategories,
            tags: resolvedTags,
            media,
            author: req.user.id,
            status,
            appearance: appearance || undefined,

        };

        if (status === "published") {
            postData.publishedAt = new Date();
        }

        if (status === "scheduled" && publishedAt) {
            postData.publishedAt = new Date(publishedAt);
        }

        const post = await Post.create(postData);

        res.status(201).json({
            message: "Post created successfully",
            post,
        });
    } catch (error) {
        console.error("CREATE POST ERROR:", error);
        next(error);
    }
};


/* -------------------- UPDATE POST -------------------- */
exports.updatePost = async (req, res, next) => {
    try {
        const { appearance, ...rest } = req.body;

        const post = await Post.findById(req.params.postId);
        if (!post) {
            return res.status(404).json({ error: "Post not found" });
        }

        if (post.author.toString() !== req.user.id) {
            return res.status(403).json({ error: "Unauthorized" });
        }

        const update = { ...rest };

        if (appearance?.preset) {
            update["appearance.preset"] = appearance.preset;
        }

        if (appearance?.custom) {
            update["appearance.custom"] = {
                ...post.appearance.custom,
                ...appearance.custom,
            };
        }

        const updatedPost = await Post.findByIdAndUpdate(
            req.params.postId,
            { $set: update },
            { new: true, runValidators: true }
        );

        res.status(200).json({
            message: "Post updated successfully",
            post: updatedPost,
        });
    } catch (error) {
        next(error);
    }
};

/* -------------------- DELETE POST -------------------- */
exports.deletePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.postId);
        if (!post) {
            return res.status(404).json({ error: "Post not found" });
        }

        if (post.author.toString() !== req.user.id) {
            return res.status(403).json({ error: "Unauthorized" });
        }

        await Comment.deleteMany({ post: post._id });
        await Analytics.deleteMany({ post: post._id });
        await post.deleteOne();

        res.status(200).json({ message: "Post deleted successfully" });
    } catch (error) {
        next(error);
    }
};

/* -------------------- PUBLISH POST -------------------- */
exports.publishPost = async (req, res, next) => {
    try {
        const { postId } = req.params;

        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ error: "Post not found" });
        }

        if (post.author.toString() !== req.user.id) {
            return res.status(403).json({ error: "Unauthorized" });
        }

        if (post.status === "published") {
            return res.status(400).json({ error: "Post already published" });
        }

        post.status = "published";
        post.publishedAt = new Date();

        await post.save();

        res.status(200).json({
            message: "Post published successfully",
            post,
        });
    } catch (error) {
        next(error);
    }
};

/* -------------------- UPVOTE -------------------- */
exports.upvotePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.postId);
        if (!post) return res.status(404).json({ error: "Post not found" });

        const userId = req.user.id;

        post.downvotes = post.downvotes.filter(
            (id) => id.toString() !== userId
        );

        const hasUpvoted = post.upvotes.some(
            (id) => id.toString() === userId
        );

        if (hasUpvoted) {
            post.upvotes = post.upvotes.filter(
                (id) => id.toString() !== userId
            );
        } else {
            post.upvotes.push(userId);
        }

        await post.save();

        await Analytics.findOneAndUpdate(
            { post: post._id, owner: post.author },
            {
                $set: {
                    "engagement.upvotes": post.upvotes.length,
                    "engagement.downvotes": post.downvotes.length,
                },
            },
            { upsert: true }
        );

        res.status(200).json({
            upvotes: post.upvotes.length,
            downvotes: post.downvotes.length,
        });
    } catch (error) {
        next(error);
    }
};

/* -------------------- DOWNVOTE -------------------- */
exports.downvotePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.postId);
        if (!post) return res.status(404).json({ error: "Post not found" });

        const userId = req.user.id;

        post.upvotes = post.upvotes.filter(
            (id) => id.toString() !== userId
        );

        const hasDownvoted = post.downvotes.some(
            (id) => id.toString() === userId
        );

        if (hasDownvoted) {
            post.downvotes = post.downvotes.filter(
                (id) => id.toString() !== userId
            );
        } else {
            post.downvotes.push(userId);
        }

        await post.save();

        await Analytics.findOneAndUpdate(
            { post: post._id, owner: post.author },
            {
                $set: {
                    "engagement.upvotes": post.upvotes.length,
                    "engagement.downvotes": post.downvotes.length,
                },
            },
            { upsert: true }
        );

        res.status(200).json({
            upvotes: post.upvotes.length,
            downvotes: post.downvotes.length,
        });
    } catch (error) {
        next(error);
    }
};

/* -------------------- MY POSTS -------------------- */
exports.getMyPosts = async (req, res, next) => {
    try {
        const posts = await Post.find({ author: req.user.id })
            .sort({ createdAt: -1 });

        const formattedPosts = posts.map((post) => ({
            _id: post._id,
            title: post.title,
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

/* -------------------- MY DRAFTS -------------------- */
exports.getMyDraftPosts = async (req, res, next) => {
    try {
        const posts = await Post.find({
            author: req.user.id,
            status: "draft",
        }).sort({ updatedAt: -1 });

        const formattedPosts = posts.map((post) => ({
            _id: post._id,
            title: post.title,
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
