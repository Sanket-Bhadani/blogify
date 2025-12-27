const Theme = require("../models/theme.model");

exports.createTheme = async (req, res, next) => {
    try {
        const theme = await Theme.create({
            ...req.body,
            owner: req.user.id,
        });

        res.status(201).json({ theme });
    } catch (error) {
        next(error);
    }
};

exports.getMyThemes = async (req, res, next) => {
    try {
        const themes = await Theme.find({ owner: req.user.id });
        res.status(200).json({ themes });
    } catch (error) {
        next(error);
    }
};

exports.deleteTheme = async (req, res, next) => {
    try {
        const theme = await Theme.findOneAndDelete({
            _id: req.params.themeId,
            owner: req.user.id,
        });

        if (!theme) {
            return res.status(404).json({ error: "Theme not found" });
        }

        res.status(200).json({ message: "Theme deleted" });
    } catch (error) {
        next(error);
    }
};
