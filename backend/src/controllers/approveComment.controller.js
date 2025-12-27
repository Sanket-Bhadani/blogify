const Comment = require("../models/comment.model");
const Post = require("../models/post.model");

exports.approveComment = async (req, res, next) => {
    try {
        const { commentId } = req.params;

        const comment = await Comment.findById(commentId);
        if (!comment) {
            return res.status(404).json({ error: "Comment not found" });
        }

        const post = await Post.findById(comment.post);
        if (!post || post.author.toString() !== req.user.id) {
            return res.status(403).json({ error: "Unauthorized" });
        }

        comment.approved = true;
        await comment.save();

        await Analytics.findOneAndUpdate(
            { post: comment.post },
            { $inc: { "engagement.comments": 1 } }
        );

        res.status(200).json({ message: "Comment approved" });
    } catch (error) {
        next(error);
    }
};
