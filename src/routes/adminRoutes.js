import express from "express";
import Subscriber from "../models/Subscriber.js";
import { protectAdmin } from "../middleware/adminAuth.js";

const router = express.Router();

/* ================= DASHBOARD STATS ================= */
router.get("/dashboard/stats", protectAdmin, async (req, res) => {
  try {
    const total = await Subscriber.countDocuments();
    const pending = await Subscriber.countDocuments({ status: "pending" });
    const approved = await Subscriber.countDocuments({ status: "approved" });
    const rejected = await Subscriber.countDocuments({ status: "rejected" });

    res.json({
      total,
      pending,
      approved,
      rejected,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to load dashboard stats" });
  }
});

/* ================= SUBSCRIBERS ================= */

/* GET ALL SUBSCRIBERS */
router.get("/subscribers", protectAdmin, async (req, res) => {
  try {
    const subscribers = await Subscriber.find().sort({ createdAt: -1 });
    res.json(subscribers);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch subscribers" });
  }
});

/* UPDATE STATUS (pending / approved / rejected) */
router.put("/subscribers/:id/status", protectAdmin, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const subscriber = await Subscriber.findById(req.params.id);
    if (!subscriber) {
      return res.status(404).json({ message: "Subscriber not found" });
    }

    subscriber.status = status;
    await subscriber.save();

    res.json({
      message: `Subscriber status updated to ${status}`,
      subscriber,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to update subscriber status" });
  }
});

export default router;
