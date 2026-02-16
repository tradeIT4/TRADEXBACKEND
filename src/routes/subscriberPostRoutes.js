import express from "express";
import protectSubscriber from "../middleware/subscriberMiddleware.js";
import CompanyPost from "../models/CompanyPost.js";

const router = express.Router();

/* ================= CREATE POST ================= */
router.post("/", protectSubscriber, async (req, res) => {
  try {
    const post = await CompanyPost.create({
      ...req.body,
      createdBy: req.user._id,
      status: "pending",
      published: false,
    });

    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* ================= GET MY POSTS ================= */
router.get("/my", protectSubscriber, async (req, res) => {
  const posts = await CompanyPost.find({
    createdBy: req.user._id,
  }).sort({ createdAt: -1 });

  res.json(posts);
});

export default router;
