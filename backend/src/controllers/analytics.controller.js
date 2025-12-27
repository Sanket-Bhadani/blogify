const Analytics = require("../models/analytics.model");

exports.getMyAnalytics = async (req, res, next) => {
  try {
    const analytics = await Analytics.find({
      owner: req.user.id
    }).populate("post", "title");

    res.status(200).json({ analytics });
  } catch (error) {
    next(error);
  }
};
