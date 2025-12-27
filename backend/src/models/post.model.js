const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        content: { type: String, required: true },

        categories: [{ type: mongoose.Schema.Types.ObjectId, ref: "Category" }],
        tags: [{ type: mongoose.Schema.Types.ObjectId, ref: "Tag" }],

        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },

        // 🎨 Post Customization / Appearance
        appearance: {
            preset: {
                type: String,
                enum: ["light", "dark", "blog"],
                default: "light",
            },
            custom: {
                fontFamily: { type: String },
                fontSize: { type: Number, min: 12, max: 32 },
                fontColor: { type: String },
                backgroundColor: { type: String },
                borderColor: { type: String },
                textAlign: {
                    type: String,
                    enum: ["left", "center", "right", "justify"],
                },
                lineHeight: { type: Number, min: 1, max: 3 },
            },
        },
        status: {
            type: String,
            enum: ["draft", "scheduled", "published"],
            default: "draft",
        },

        publishedAt: {
            type: Date,
            required: function () {
                return this.status === "published";
            },
        },

        media: [
            {
                type: {
                    type: String, // image | video | embed
                    enum: ["image", "video", "embed"],
                },
                url: { type: String },
            },
        ],

        upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
        downvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

        commentsCount: { type: Number, default: 0 },
    },
    { timestamps: true }
);

/* 🔍 Full-text search */
postSchema.index({ title: "text", content: "text" });
postSchema.index({ publishedAt: -1 });
postSchema.index({ commentsCount: -1 });

module.exports = mongoose.model("Post", postSchema);
