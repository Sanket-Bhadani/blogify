const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");

const {
  createTheme,
  getMyThemes,
  deleteTheme
} = require("../controllers/theme.controller");

router.post("/", auth, createTheme);
router.get("/", auth, getMyThemes);
router.delete("/:themeId", auth, deleteTheme);

module.exports = router;
