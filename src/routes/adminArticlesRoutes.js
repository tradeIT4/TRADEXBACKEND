import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { listArticles, createArticle, updateArticle, deleteArticle } from "../controllers/adminArticlesController.js";

const router = express.Router();

router.use(protect, adminOnly);

router.get("/", listArticles);
router.post("/", createArticle);
router.put("/:id", updateArticle);
router.delete("/:id", deleteArticle);

export default router;
