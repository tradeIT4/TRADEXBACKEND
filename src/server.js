import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// 🔹 ROUTES
import authRoutes from "./routes/authRoutes.js";
import adminAuthRoutes from "./routes/adminAuthRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import subscriberAuthRoutes from "./routes/subscriberAuthRoutes.js";
import publicContentRoutes from "./routes/publicContentRoutes.js";
import adminContentRoutes from "./routes/adminContentRoutes.js";
import adminCompanyPostApprovalRoutes from "./routes/adminCompanyPostApprovalRoutes.js";
import subscriberCompanyPostRoutes from "./routes/subscriberCompanyPostRoutes.js";

// 🔹 ENV CONFIG
dotenv.config();

// 🔹 APP INIT
const app = express();

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ================= DATABASE ================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

/* ================= ROUTES ================= */

// 🔐 AUTH ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/auth/admin", adminAuthRoutes);
app.use("/api/subscribers", subscriberAuthRoutes);

// 🛠 ADMIN ROUTES
app.use("/api/admin", adminRoutes);
app.use("/api/admin/content", adminContentRoutes);
app.use("/api/admin/company-posts-approval", adminCompanyPostApprovalRoutes);

// 🌍 PUBLIC ROUTES
app.use("/api/public", publicContentRoutes);

// 👤 SUBSCRIBER ROUTES
app.use("/api/subscriber/company-posts", subscriberCompanyPostRoutes);

// 📁 STATIC UPLOADS FOLDER
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ================= TEST ROUTE ================= */
app.get("/", (req, res) => {
  res.send("🚀 TradeX API is running");
});

/* ================= SERVER ================= */
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`❌ Port ${PORT} is already in use. Please stop the process using that port or set a different PORT.`);
    process.exit(1);
  }
  throw err;
});
