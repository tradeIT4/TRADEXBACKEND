import express from "express";
import protectSubscriber from "../middleware/subscriberMiddleware.js";
import CompanyPost from "../models/CompanyPost.js";

const router = express.Router();

/* GET MY POSTS */
router.get("/mine", protectSubscriber, async (req, res) => {
  try {
    const posts = await CompanyPost.find({
      createdBySubscriber: req.subscriber._id,
    }).sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch posts" });
  }
});

/* CREATE POST */
router.post("/", protectSubscriber, async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      image,
      content,
      language,
      author,
      date,
    } = req.body;

    const post = await CompanyPost.create({
      title,
      category,
      description,
      image,
      content,
      language,
      author,
      date,
      status: "pending",
      published: false,
      createdBySubscriber: req.subscriber._id,
    });

    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
