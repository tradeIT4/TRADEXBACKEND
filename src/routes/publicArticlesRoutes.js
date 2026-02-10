import express from "express";
import {
  getArticles,
  getFeaturedArticles,
  getArticleById,
} from "../controllers/publicArticlesController.js";

const router = express.Router();

router.get("/", getArticles);
router.get("/featured", getFeaturedArticles);
router.get("/:id", getArticleById);

export default router;
