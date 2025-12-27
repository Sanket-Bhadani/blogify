const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");

const {
    getTags,
    createTag,
    updateTag,
    deleteTag
} = require("../controllers/tag.controller");

router.get("/", getTags);
router.post("/", auth, createTag);
router.put("/:tagId", auth, updateTag);
router.delete("/:tagId", auth, deleteTag);

module.exports = router;
