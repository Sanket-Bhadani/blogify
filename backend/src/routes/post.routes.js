const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const {
    createPost,
    updatePost,
    deletePost,
    upvotePost,
    downvotePost,
    getMyPosts,
    getMyDraftPosts,
    publishPost
} = require("../controllers/post.controller");

router.post("/", auth, createPost);
router.put("/:postId", auth, updatePost);
router.delete("/:postId", auth, deletePost);
router.put("/:postId/upvote", auth, upvotePost);
router.put("/:postId/downvote", auth, downvotePost);
router.get("/me", auth, getMyPosts);
router.get("/me/drafts", auth, getMyDraftPosts);
router.put("/:postId/publish", auth, publishPost);


module.exports = router;
