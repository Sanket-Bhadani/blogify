const Comment = require("../models/comment.model");
const Post = require("../models/post.model");
const Analytics = require("../models/analytics.model");

/**
 * ADD COMMENT
 */
exports.addComment = async (req, res, next) => {
    try {
        const { content, parentComment } = req.body;
        const { postId } = req.params;

        if (!content) {
            return res
                .status(400)
                .json({ error: "Comment content is required" });
        }

        if (parentComment) {
            const parent = await Comment.findById(parentComment);
            if (!parent || parent.deleted) {
                return res
                    .status(400)
                    .json({ error: "Cannot reply to deleted comment" });
            }
        }

        const comment = await Comment.create({
            content,
            post: postId,
            author: req.user.id,
            parentComment: parentComment || null,
            approved: false,
        });
        await Analytics.findOneAndUpdate(
            { post: comment.post },
            { $inc: { "engagement.comments": 1 } }
        );

        await Post.findByIdAndUpdate(postId, {
            $inc: { commentsCount: 1 },
        });

        res.status(201).json({
            message: parentComment
                ? "Reply added successfully"
                : "Comment added successfully",
            comment,
        });
    } catch (error) {
        next(error);
    }
};

/**
 * EDIT COMMENT (COMMENT OWNER ONLY)
 */
exports.editComment = async (req, res, next) => {
    try {
        const { content } = req.body;
        const { commentId } = req.params;

        if (!content) {
            return res.status(400).json({ error: "Content is required" });
        }

        const comment = await Comment.findById(commentId);

        if (!comment) {
            return res.status(404).json({ error: "Comment not found" });
        }

        if (comment.author.toString() !== req.user.id) {
            return res.status(403).json({ error: "Unauthorized" });
        }

        comment.content = content;
        await comment.save();

        res.status(200).json({ message: "Comment updated successfully" });
    } catch (error) {
        next(error);
    }
};

/**
 * DELETE COMMENT
 * Allowed:
 *  - Comment author
 *  - Post author (blog owner)
 */
exports.deleteComment = async (req, res, next) => {
    try {
        const { commentId } = req.params;

        const comment = await Comment.findById(commentId);
        if (!comment) {
            return res.status(404).json({ error: "Comment not found" });
        }

        const post = await Post.findById(comment.post);

        const isCommentOwner = comment.author.toString() === req.user.id;
        const isPostOwner = post && post.author.toString() === req.user.id;

        if (!isCommentOwner && !isPostOwner) {
            return res.status(403).json({ error: "Unauthorized" });
        }

        comment.deleted = true;
        await comment.save();

        await Post.findByIdAndUpdate(comment.post, {
            $inc: { commentsCount: -1 },
        });

        res.status(200).json({ message: "Comment deleted successfully" });
    } catch (error) {
        next(error);
    }
};

//upvote

exports.upvoteComment = async (req, res, next) => {
    try {
        const { commentId } = req.params;

        const comment = await Comment.findById(commentId);
        if (!comment) {
            return res.status(404).json({ error: "Comment not found" });
        }
        if (comment.author.toString() === req.user.id) {
            return res
                .status(400)
                .json({ error: "You cannot vote on your own comment" });
        }

        // Remove downvote if exists
        comment.downvotes = comment.downvotes.filter(
            (id) => id.toString() !== req.user.id
        );

        // Toggle upvote
        if (comment.upvotes.includes(req.user.id)) {
            comment.upvotes = comment.upvotes.filter(
                (id) => id.toString() !== req.user.id
            );
        } else {
            comment.upvotes.push(req.user.id);
        }

        await comment.save();

        res.status(200).json({
            upvotes: comment.upvotes.length,
            downvotes: comment.downvotes.length,
        });
    } catch (error) {
        next(error);
    }
};

//downvote

exports.downvoteComment = async (req, res, next) => {
    try {
        const { commentId } = req.params;

        const comment = await Comment.findById(commentId);
        if (!comment) {
            return res.status(404).json({ error: "Comment not found" });
        }
        if (comment.author.toString() === req.user.id) {
            return res
                .status(400)
                .json({ error: "You cannot vote on your own comment" });
        }

        // Remove upvote if exists
        comment.upvotes = comment.upvotes.filter(
            (id) => id.toString() !== req.user.id
        );

        // Toggle downvote
        if (comment.downvotes.includes(req.user.id)) {
            comment.downvotes = comment.downvotes.filter(
                (id) => id.toString() !== req.user.id
            );
        } else {
            comment.downvotes.push(req.user.id);
        }

        await comment.save();

        res.status(200).json({
            upvotes: comment.upvotes.length,
            downvotes: comment.downvotes.length,
        });
    } catch (error) {
        next(error);
    }
};

//Get Threaded Comments

exports.getPostComments = async (req, res, next) => {
    try {
        const { postId } = req.params;

        const comments = await Comment.find({
            post: postId,
            approved: true,
            deleted: false,
        })

            .populate("author", "email")
            .sort({ createdAt: 1 });

        // Build tree
        const map = {};
        const roots = [];

        comments.forEach((c) => {
            map[c._id] = { ...c.toObject(), replies: [] };
        });

        comments.forEach((c) => {
            if (c.parentComment) {
                map[c.parentComment]?.replies.push(map[c._id]);
            } else {
                roots.push(map[c._id]);
            }
        });

        res.status(200).json({ comments: roots });
    } catch (error) {
        next(error);
    }
};
