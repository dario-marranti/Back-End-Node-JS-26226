import * as categoriesModel from "../models/categories.model.js";

export const getAllCategories = (req, res) => {
  const categories = categoriesModel.findAllCategories();
  return res.json(categories);
};