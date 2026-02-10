import CompanyPost from "../models/CompanyPost.js";

export const listCompany = async (req, res) => {
  const items = await CompanyPost.find().sort({ createdAt: -1 });
  res.json(items);
};

export const createCompany = async (req, res) => {
  const created = await CompanyPost.create(req.body);
  res.status(201).json(created);
};

export const updateCompany = async (req, res) => {
  const updated = await CompanyPost.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

export const deleteCompany = async (req, res) => {
  await CompanyPost.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
};
