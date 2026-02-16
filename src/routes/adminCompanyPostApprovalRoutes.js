import express from "express";
import protectAdmin from "../middleware/adminMiddleware.js";
import CompanyPost from "../models/CompanyPost.js";
import mongoose from "mongoose";

const router = express.Router();

/* List all subscriber-created posts (filter optional) */
router.get("/", protectAdmin, async (req, res) => {
  try {
    const { status } = req.query; // pending/approved/rejected
    const filter = { createdBySubscriber: { $ne: null } };
    if (status) filter.status = status;

    const items = await CompanyPost.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch {
    res.status(500).json({ message: "Failed to load posts" });
  }
});

/* Update status: pending→approved/rejected, rejected→approved, approved→rejected */
router.put("/:id/status", protectAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNote } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const post = await CompanyPost.findById(id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.status = status;
    post.adminNote = adminNote || "";

    // ✅ publish rules
    if (status === "approved") post.published = true;
    if (status === "rejected") post.published = false;
    if (status === "pending") post.published = false;

    const saved = await post.save();
    res.json(saved);
  } catch (e) {
    res.status(400).json({ message: e.message || "Update failed" });
  }
});

export default router;
