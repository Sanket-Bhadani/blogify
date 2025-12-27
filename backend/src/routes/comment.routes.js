const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");

const {
  addComment,
  editComment,
  deleteComment,
  getPostComments,
  upvoteComment,
  downvoteComment
} = require("../controllers/comment.controller");

router.get("/:postId", getPostComments);
router.post("/:postId", auth, addComment);
router.put("/edit/:commentId", auth, editComment);
router.delete("/:commentId", auth, deleteComment);
router.put("/:commentId/upvote", auth, upvoteComment);
router.put("/:commentId/downvote", auth, downvoteComment);

module.exports = router;
