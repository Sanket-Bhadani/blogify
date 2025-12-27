const Tag = require("../models/tag.model");
const Post = require("../models/post.model");

/**
 * GET all tags
 */
exports.getTags = async (req, res, next) => {
    try {
        const tags = await Tag.find().sort({ name: 1 });
        res.status(200).json({ tags });
    } catch (error) {
        next(error);
    }
};

/**
 * CREATE tag
 */
exports.createTag = async (req, res, next) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ error: "Tag name is required" });
        }

        const existingTag = await Tag.findOne({
            name: name.trim()
        });

        if (existingTag) {
            return res
                .status(400)
                .json({ error: "Tag with this name already exists" });
        }

        await Tag.create({ name: name.trim() });

        res.status(201).json({ message: "Tag created successfully" });
    } catch (error) {
        next(error);
    }
};

/**
 * UPDATE tag
 */
exports.updateTag = async (req, res, next) => {
    try {
        const { name } = req.body;
        const { tagId } = req.params;

        if (!name) {
            return res.status(400).json({ error: "Tag name is required" });
        }

        const duplicate = await Tag.findOne({
            name: name.trim(),
            _id: { $ne: tagId }
        });

        if (duplicate) {
            return res
                .status(400)
                .json({ error: "Tag with this name already exists" });
        }

        const tag = await Tag.findByIdAndUpdate(
            tagId,
            { name: name.trim() },
            { new: true }
        );

        if (!tag) {
            return res.status(404).json({ error: "Tag not found" });
        }

        res.status(200).json({ message: "Tag updated successfully" });
    } catch (error) {
        next(error);
    }
};

/**
 * DELETE tag
 */
exports.deleteTag = async (req, res, next) => {
    try {
        const { tagId } = req.params;

        // Check if tag is assigned to any post
        const usedInPost = await Post.findOne({
            tags: tagId
        });

        if (usedInPost) {
            return res.status(400).json({
                error: "Tag is assigned to a post and cannot be deleted"
            });
        }

        const tag = await Tag.findByIdAndDelete(tagId);

        if (!tag) {
            return res.status(404).json({ error: "Tag not found" });
        }

        res.status(200).json({ message: "Tag deleted successfully" });
    } catch (error) {
        next(error);
    }
};
