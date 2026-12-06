const express = require("express");
const healthRoutes = require("./healthRoutes");
const authRoutes = require("./authRoutes");
const contactRoutes = require("./contactRoutes");

const router = express.Router();

// Mount health routes
router.use("/", healthRoutes);
router.use("/auth", authRoutes);
router.use("/contacts", contactRoutes);

module.exports = router;