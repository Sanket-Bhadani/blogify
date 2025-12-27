const mongoose = require("mongoose");

const themeSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    preset: {
      type: String,
      enum: ["default", "blog", "minimal", "dark", "custom"],
      required: true
    },

    styles: {
      fontFamily: String,
      fontSize: { type: Number, min: 12, max: 32 },
      fontColor: String,
      backgroundColor: String,
      borderColor: String,
      lineHeight: { type: Number, min: 1, max: 3 }
    },

    logo: {
      type: String // URL
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Theme", themeSchema);
