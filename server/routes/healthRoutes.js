const express = require("express");

const router = express.Router();

// Health check route
router.get("/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "MERN backend is running!"
    });
});

module.exports = router;