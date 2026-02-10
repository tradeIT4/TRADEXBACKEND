import Article from "../models/Article.js";

export const listArticles = async (req, res) => {
  const items = await Article.find().sort({ createdAt: -1 });
  res.json(items);
};

export const createArticle = async (req, res) => {
  const created = await Article.create(req.body);
  res.status(201).json(created);
};

export const updateArticle = async (req, res) => {
  const updated = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

export const deleteArticle = async (req, res) => {
  await Article.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
};
