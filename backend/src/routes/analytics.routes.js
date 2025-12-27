const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const { getMyAnalytics } = require("../controllers/analytics.controller");

router.get("/", auth, getMyAnalytics);

module.exports = router;
