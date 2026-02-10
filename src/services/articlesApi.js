import { apiGet } from "./api";

export const fetchArticles = (language, category) =>
  apiGet(`/api/articles?language=${language}&category=${category}`);

export const fetchFeaturedArticles = (language) =>
  apiGet(`/api/articles/featured?language=${language}`);

export const fetchArticleById = (id) =>
  apiGet(`/api/articles/${id}`);
