import express from "express";
import mongoose from "mongoose";
import Subscriber from "../models/Subscriber.js";
import CompanyPost from "../models/CompanyPost.js";
import { protectAdmin } from "../middleware/adminAuth.js";

const router = express.Router();

/* =====================================================
   ================= DASHBOARD STATS ===================
===================================================== */

router.get("/dashboard/stats", protectAdmin, async (req, res) => {
  try {
    const [total, pending, approved, rejected] = await Promise.all([
      Subscriber.countDocuments(),
      Subscriber.countDocuments({ status: "pending" }),
      Subscriber.countDocuments({ status: "approved" }),
      Subscriber.countDocuments({ status: "rejected" }),
    ]);

    res.json({
      success: true,
      total,
      pending,
      approved,
      rejected,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load dashboard stats",
    });
  }
});

/* =====================================================
   ================= SUBSCRIBERS =======================
===================================================== */

router.get("/subscribers", protectAdmin, async (req, res) => {
  try {
    const subscribers = await Subscriber.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: subscribers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch subscribers",
    });
  }
});

router.put("/subscribers/:id/status", protectAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid subscriber ID",
      });
    }

    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const subscriber = await Subscriber.findById(id);
    if (!subscriber) {
      return res.status(404).json({
        success: false,
        message: "Subscriber not found",
      });
    }

    subscriber.status = status;
    await subscriber.save();

    res.json({
      success: true,
      message: `Subscriber status updated to ${status}`,
      data: subscriber,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update subscriber status",
    });
  }
});

/* =====================================================
   ========== SUBSCRIBER COMPANY POST REVIEW ===========
===================================================== */

router.get("/company-posts/pending", protectAdmin, async (req, res) => {
  try {
    const posts = await CompanyPost.find({ status: "pending" })
      .populate("createdBy", "fullname email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch pending posts",
    });
  }
});

router.put("/company-posts/:id/review", protectAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID",
      });
    }

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review status",
      });
    }

    const post = await CompanyPost.findById(id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    post.status = status;
    post.published = status === "approved";

    await post.save();

    res.json({
      success: true,
      message: `Post ${status}`,
      data: post,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to review post",
    });
  }
});

export default router;

