import express from "express";
import protectSubscriber from "../middleware/subscriberMiddleware.js";
import CompanyPost from "../models/CompanyPost.js";

const router = express.Router();

/* Create (Subscriber) */
router.post("/", protectSubscriber, async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      image,
      author,
      date,
      content,
      language,
    } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const created = await CompanyPost.create({
      title,
      category: category || "Company Update",
      description: description || "",
      image: image || "",
      author: author || req.subscriber.fullname || "Subscriber",
      date: date || new Date().toLocaleDateString(),
      content,
      language: language || "en",

      // ✅ forced workflow
      status: "pending",
      published: false,
      adminNote: "",

      createdBySubscriber: req.subscriber._id,
    });

    res.status(201).json(created);
  } catch (e) {
    res.status(400).json({ message: e.message || "Create failed" });
  }
});

/* My Posts */
router.get("/mine", protectSubscriber, async (req, res) => {
  try {
    const items = await CompanyPost.find({
      createdBySubscriber: req.subscriber._id,
    }).sort({ createdAt: -1 });

    res.json(items);
  } catch {
    res.status(500).json({ message: "Failed to fetch your posts" });
  }
});

export default router;
