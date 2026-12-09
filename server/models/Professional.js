const { Schema, model } = require("mongoose");

module.exports = model("Professional", new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    headline: { type: String, required: true, trim: true }, // e.g. "Flutter developer"
    category: { type: String, required: true },
    skills: { type: [String], default: [] },
    bio: { type: String, default: "" },
    location: { type: String, default: "" },
    yearsExperience: { type: Number, default: 0 },
    workMode: { type: String, enum: ["remote", "onsite", "hybrid"], default: "remote" },
    linkedin: { type: String, default: "" },
    available: { type: Boolean, default: true },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    reviewNote: { type: String, default: "" },
    reviewedAt: Date,
  },
  { timestamps: true }
));