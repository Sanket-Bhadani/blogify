const Category = require("../models/category.model");
const Post = require("../models/post.model");

/**
 * GET all categories
 */
exports.getCategories = async (req, res, next) => {
    try {
        const categories = await Category.find().sort({ name: 1 });
        res.status(200).json({ categories });
    } catch (error) {
        next(error);
    }
};

/**
 * CREATE category
 */
exports.createCategory = async (req, res, next) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ error: "Category name is required" });
        }

        const existingCategory = await Category.findOne({
            name: name.trim()
        });

        if (existingCategory) {
            return res
                .status(400)
                .json({ error: "Category with this name already exists" });
        }

        await Category.create({ name: name.trim() });

        res.status(201).json({ message: "Category created successfully" });
    } catch (error) {
        next(error);
    }
};

/**
 * UPDATE category
 */
exports.updateCategory = async (req, res, next) => {
    try {
        const { name } = req.body;
        const { categoryId } = req.params;

        if (!name) {
            return res.status(400).json({ error: "Category name is required" });
        }

        const duplicate = await Category.findOne({
            name: name.trim(),
            _id: { $ne: categoryId }
        });

        if (duplicate) {
            return res
                .status(400)
                .json({ error: "Category with this name already exists" });
        }

        const category = await Category.findByIdAndUpdate(
            categoryId,
            { name: name.trim() },
            { new: true }
        );

        if (!category) {
            return res.status(404).json({ error: "Category not found" });
        }

        res.status(200).json({ message: "Category updated successfully" });
    } catch (error) {
        next(error);
    }
};

/**
 * DELETE category
 */
exports.deleteCategory = async (req, res, next) => {
    try {
        const { categoryId } = req.params;

        // Check if category is assigned to any post
        const usedInPost = await Post.findOne({
            categories: categoryId
        });

        if (usedInPost) {
            return res.status(400).json({
                error: "Category is assigned to a post and cannot be deleted"
            });
        }

        const category = await Category.findByIdAndDelete(categoryId);

        if (!category) {
            return res.status(404).json({ error: "Category not found" });
        }

        res.status(200).json({ message: "Category deleted successfully" });
    } catch (error) {
        next(error);
    }
};
