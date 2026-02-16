import express from "express";
import mongoose from "mongoose";

import NewsArticle from "../models/NewsArticle.js";
import CompanyPost from "../models/CompanyPost.js";
import Video from "../models/Video.js";

const router = express.Router();

/* =====================================================
   ======================= NEWS ========================
===================================================== */

/* Get all published news */
router.get("/news", async (req, res) => {
  try {
    const { lang } = req.query;

    const filter = { published: true };
    if (lang) filter.language = lang;

    const items = await NewsArticle.find(filter).sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    console.error("NEWS FETCH ERROR:", error);
    res.status(500).json({ message: "Failed to fetch news" });
  }
});

/* Get single news article */
router.get("/news/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { lang } = req.query;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: "Article not found" });
    }

    const article = await NewsArticle.findById(id);

    if (!article || !article.published || (lang && article.language !== lang)) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.json(article);
  } catch (error) {
    console.error("ARTICLE FETCH ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   ================= COMPANY POSTS =====================
===================================================== */

/* Get all approved & published company posts */
router.get("/company-posts", async (req, res) => {
  try {
    const { lang } = req.query;

    const filter = {
      status: "approved",
      published: true,
    };

    if (lang) filter.language = lang;

    const items = await CompanyPost.find(filter).sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    console.error("COMPANY POSTS ERROR:", error);
    res.status(500).json({ message: "Failed to fetch company posts" });
  }
});

/* Get single company post */
router.get("/company-posts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { lang } = req.query;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: "Post not found" });
    }

    const post = await CompanyPost.findById(id);

    if (
      !post ||
      post.status !== "approved" ||
      !post.published ||
      (lang && post.language !== lang)
    ) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  } catch (error) {
    console.error("COMPANY POST ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* =====================================================
   ======================= VIDEOS ======================
===================================================== */

/* Get all published videos */
router.get("/videos", async (req, res) => {
  try {
    const { lang } = req.query;

    const filter = { published: true };
    if (lang) filter.language = lang;

    const items = await Video.find(filter).sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    console.error("VIDEOS FETCH ERROR:", error);
    res.status(500).json({ message: "Failed to fetch videos" });
  }
});

/* Get single video */
router.get("/videos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { lang } = req.query;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: "Video not found" });
    }

    const video = await Video.findById(id);

    if (!video || !video.published || (lang && video.language !== lang)) {
      return res.status(404).json({ message: "Video not found" });
    }

    res.json(video);
  } catch (error) {
    console.error("VIDEO FETCH ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
