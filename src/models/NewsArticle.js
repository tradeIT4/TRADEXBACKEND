import mongoose from "mongoose";

const newsSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    author: { type: String, default: "TradeX Desk" },
    date: { type: String, required: true },
    content: { type: String, required: true },
    language: { type: String, default: "en" }, // 🔥 ADD THIS
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("NewsArticle", newsSchema);