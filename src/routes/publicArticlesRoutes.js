import express from "express";
import NewsArticle from "../models/NewsArticle.js";
import CompanyPost from "../models/CompanyPost.js";
import Video from "../models/Video.js";
import {
  getArticles,
  getFeaturedArticles,
  getArticleById,
} from "../controllers/publicArticlesController.js";

const router = express.Router();

/* ================= PUBLIC ARTICLES (Controller Based) ================= */
router.get("/articles", getArticles);
router.get("/articles/featured", getFeaturedArticles);
router.get("/articles/:id", getArticleById);

/* ================= NEWS ================= */
router.get("/news", async (req, res) => {
  try {
    const items = await NewsArticle.find({ published: true }).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

router.get("/news/:id", async (req, res) => {
  try {
    const item = await NewsArticle.findById(req.params.id);
    if (!item || !item.published)
      return res.status(404).json({ message: "Not found" });

    res.json(item);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

/* ================= COMPANY POSTS ================= */
router.get("/company-posts", async (req, res) => {
  try {
    const items = await CompanyPost.find({ published: true }).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

router.get("/company-posts/:id", async (req, res) => {
  try {
    const item = await CompanyPost.findById(req.params.id);
    if (!item || !item.published)
      return res.status(404).json({ message: "Not found" });

    res.json(item);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

/* ================= VIDEOS ================= */
router.get("/videos", async (req, res) => {
  try {
    const items = await Video.find({ published: true }).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
