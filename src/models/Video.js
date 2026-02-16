import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, default: "Videos" },
    image: { type: String, required: true },
    youtubeUrl: { type: String, required: true },
    language: { type: String, default: "en" }, // 🔥 IMPORTANT
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Video", videoSchema);