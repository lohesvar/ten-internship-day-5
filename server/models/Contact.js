const mongoose = require("mongoose");

const phonePattern = /^[+]?[\d\s().-]{7,20}$/;

const contactSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: [true, "First name is required"],
            trim: true,
            maxlength: [50, "First name cannot exceed 50 characters"]
        },
        lastName: {
            type: String,
            required: [true, "Last name is required"],
            trim: true,
            maxlength: [50, "Last name cannot exceed 50 characters"]
        },
        email: {
            type: String,
            lowercase: true,
            trim: true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email"]
        },
        phone: {
            type: String,
            trim: true,
            maxlength: [20, "Phone cannot exceed 20 characters"],
            match: [phonePattern, "Please provide a valid phone number"]
        },
        company: { type: String, trim: true, maxlength: [100, "Company cannot exceed 100 characters"] },
        jobTitle: { type: String, trim: true, maxlength: [100, "Job title cannot exceed 100 characters"] },
        notes: { type: String, trim: true, maxlength: [1000, "Notes cannot exceed 1000 characters"], default: "" },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Contact owner is required"],
            index: true
        }
    },
    { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

contactSchema.virtual("fullName").get(function () {
    return `${this.firstName} ${this.lastName}`.trim();
});

contactSchema.virtual("displayName").get(function () {
    return this.company ? `${this.fullName} · ${this.company}` : this.fullName;
});

contactSchema.index({ owner: 1, createdAt: -1 });
contactSchema.index({ owner: 1, firstName: 1, lastName: 1 });
contactSchema.index({ owner: 1, email: 1 });

module.exports = mongoose.model("Contact", contactSchema);
