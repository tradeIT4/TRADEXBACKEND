import mongoose from "mongoose";

const companyPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, default: "Company Update" },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    author: { type: String, default: "" },
    date: { type: String, default: "" },
    content: { type: String, default: "" },
    language: { type: String, enum: ["en", "am"], default: "en" },

    // ✅ publishing
    published: { type: Boolean, default: false },

    // ✅ approval workflow
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
      index: true,
    },
    adminNote: { type: String, default: "" },

    // ✅ ownership
    createdBySubscriber: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subscriber",
      default: null,
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("CompanyPost", companyPostSchema);
