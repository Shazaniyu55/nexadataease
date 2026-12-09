const { Schema, model } = require("mongoose");

module.exports = model("HireRequest", new Schema(
  {
    professional: { type: Schema.Types.ObjectId, ref: "Professional", required: true },
    clientName: { type: String, required: true, trim: true },
    clientOrg: { type: String, trim: true, default: "" },
    clientEmail: { type: String, required: true, lowercase: true, trim: true },
    clientPhone: { type: String, trim: true, default: "" },
    message: { type: String, required: true, maxlength: 2000 },
    status: { type: String, enum: ["new", "contacted", "closed"], default: "new" },
  },
  { timestamps: true }
));