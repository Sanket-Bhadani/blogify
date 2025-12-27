const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");

const {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory
} = require("../controllers/category.controller");

router.get("/", getCategories);
router.post("/", auth, createCategory);
router.put("/:categoryId", auth, updateCategory);
router.delete("/:categoryId", auth, deleteCategory);

module.exports = router;
