const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const postRoutes = require("./routes/post.routes");
const categoryRoutes = require("./routes/category.routes");
const tagRoutes = require("./routes/tag.routes");
const feedRoutes = require("./routes/feed.routes");
const commentRoutes = require("./routes/comment.routes");
const themeRoutes = require("./routes/theme.routes");
const analyticsRoutes = require("./routes/analytics.routes");

const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
    res.send("Welcome to the Blogging Platform API");
});

app.use("/api/v1/feed", feedRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/posts", postRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/tags", tagRoutes);
app.use("/api/v1/comments", commentRoutes);
app.use("/api/v1/themes", themeRoutes);
app.use("/api/v1/analytics", analyticsRoutes);

app.use(errorHandler);

module.exports = app;


