const Contact = require("../models/Contact");
const AppError = require("../utils/AppError");

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const createContact = async (req, res, next) => {
    try {
        const contact = await Contact.create({ ...req.body, owner: req.user._id });
        res.status(201).json({ status: "success", data: { contact } });
    } catch (error) {
        next(error);
    }
};

const getContacts = async (req, res, next) => {
    try {
        const page = Math.max(Number(req.query.page) || 1, 1);
        const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 100);
        const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
        const sort = req.query.sort === "name" ? { firstName: 1, lastName: 1 } : { createdAt: -1 };

        const filter = { owner: req.user._id };
        if (search) {
            const safeSearch = escapeRegex(search);
            filter.$or = [
                { firstName: { $regex: safeSearch, $options: "i" } },
                { lastName: { $regex: safeSearch, $options: "i" } },
                { email: { $regex: safeSearch, $options: "i" } },
                { company: { $regex: safeSearch, $options: "i" } }
            ];
        }

        const [contacts, total] = await Promise.all([
            Contact.find(filter).sort(sort).skip((page - 1) * limit).limit(limit),
            Contact.countDocuments(filter)
        ]);

        res.status(200).json({
            status: "success",
            data: {
                contacts,
                pagination: { page, limit, total, pages: Math.ceil(total / limit) }
            }
        });
    } catch (error) {
        next(error);
    }
};

const getContact = async (req, res, next) => {
    try {
        const contact = await Contact.findOne({ _id: req.params.id, owner: req.user._id });
        if (!contact) throw new AppError("Contact not found", 404);
        res.status(200).json({ status: "success", data: { contact } });
    } catch (error) {
        next(error);
    }
};

const updateContact = async (req, res, next) => {
    try {
        const contact = await Contact.findOne({ _id: req.params.id, owner: req.user._id });
        if (!contact) throw new AppError("Contact not found", 404);

        const allowed = ["firstName", "lastName", "email", "phone", "company", "jobTitle", "notes"];
        for (const field of allowed) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) contact[field] = req.body[field];
        }
        await contact.save();

        res.status(200).json({ status: "success", data: { contact } });
    } catch (error) {
        next(error);
    }
};

const deleteContact = async (req, res, next) => {
    try {
        const contact = await Contact.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
        if (!contact) throw new AppError("Contact not found", 404);
        res.status(200).json({ status: "success", data: null });
    } catch (error) {
        next(error);
    }
};

module.exports = { createContact, getContacts, getContact, updateContact, deleteContact };
