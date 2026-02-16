import express from "express";
import protectAdmin from "../middleware/adminMiddleware.js";

import NewsArticle from "../models/NewsArticle.js";
import CompanyPost from "../models/CompanyPost.js";
import Video from "../models/Video.js";

const router = express.Router();

/* ================= GET ================= */
router.get("/:type", protectAdmin, async (req, res) => {
  const { type } = req.params;

  try {
    if (type === "news") {
      const items = await NewsArticle.find().sort({ createdAt: -1 });
      return res.json(items);
    }

    if (type === "company-posts") {
      const items = await CompanyPost.find().sort({ createdAt: -1 });
      return res.json(items);
    }

    if (type === "videos") {
      const items = await Video.find().sort({ createdAt: -1 });
      return res.json(items);
    }

    return res.status(400).json({ message: "Invalid content type" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* ================= CREATE ================= */
router.post("/:type", protectAdmin, async (req, res) => {
  const { type } = req.params;

  try {
    if (type === "news") {
      const item = await NewsArticle.create(req.body);
      return res.status(201).json(item);
    }

    if (type === "company-posts") {
      const item = await CompanyPost.create(req.body);
      return res.status(201).json(item);
    }

    if (type === "videos") {
      const item = await Video.create(req.body);
      return res.status(201).json(item);
    }

    return res.status(400).json({ message: "Invalid content type" });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
});

/* ================= UPDATE ================= */
router.put("/:type/:id", protectAdmin, async (req, res) => {
  const { type, id } = req.params;

  try {
    let Model;

    if (type === "news") Model = NewsArticle;
    if (type === "company-posts") Model = CompanyPost;
    if (type === "videos") Model = Video;

    if (!Model) {
      return res.status(400).json({ message: "Invalid content type" });
    }

    const item = await Model.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!item) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* ================= DELETE ================= */
router.delete("/:type/:id", protectAdmin, async (req, res) => {
  const { type, id } = req.params;

  try {
    let Model;

    if (type === "news") Model = NewsArticle;
    if (type === "company-posts") Model = CompanyPost;
    if (type === "videos") Model = Video;

    if (!Model) {
      return res.status(400).json({ message: "Invalid content type" });
    }

    const item = await Model.findByIdAndDelete(id);

    if (!item) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
