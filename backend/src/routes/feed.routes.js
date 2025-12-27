const express = require("express");
const router = express.Router();

const {
    getHomeFeed,
    getCategoryFeed,
    getTagFeed,
    searchPosts,
    getTrendingPosts
} = require("../controllers/feed.controller");

router.get("/", getHomeFeed);
router.get("/search", searchPosts);
router.get("/trending", getTrendingPosts);
router.get("/category/:categoryId", getCategoryFeed);
router.get("/tag/:tagId", getTagFeed);

module.exports = router;
