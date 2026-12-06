const express = require("express");
const {
    createContact,
    getContacts,
    getContact,
    updateContact,
    deleteContact
} = require("../controllers/contactController");
const { protect } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");
const AppError = require("../utils/AppError");

const router = express.Router();
router.use(protect);

const validateContact = validateRequest((req) => {
    if (!req.body || typeof req.body !== "object") return "A JSON object is required";
    if (req.method === "POST" && (!req.body.firstName || !req.body.lastName)) {
        return "First name and last name are required";
    }
    return null;
});

router.route("/").get(getContacts).post(validateContact, createContact);
router.route("/:id").get(getContact).patch(validateContact, updateContact).delete(deleteContact);

module.exports = router;
