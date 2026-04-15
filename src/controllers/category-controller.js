import CategoryModel from "../models/category-model.js";

export const createCategory = async (req, resp) => {
  const { name, description } = req.body;

  try {
    const newCategory = await CategoryModel.create({ name, description });

    resp
      .status(201)
      .json({
        message: "Category created successfully.",
        category: newCategory,
      });
  } catch (error) {
    resp.status(500).json({
      message: "Error creating category",
      error: error.message,
    });
  }
};

export const getAllCategories = async (req, resp) => {
  try {
    const categories = await CategoryModel.find({});
    resp.status(200).json({
      message: "Category fetched successfully",
      categories: categories,
    });
  } catch (error) {
    resp
      .status(500)
      .json({ message: "Error fetching categories", error: error.message });
  }
};

export const getCategoryById = async (req, resp) => {
  const { id } = req.params;
  try {
    const category = await CategoryModel.findById(id);

    if (!category) {
      return resp.status(404).json({ message: "Category not found" });
    }

    resp.status(200).json({
      message: "Category fetched successfully",
      category: category,
    });
  } catch (error) {
    resp
      .status(500)
      .json({ message: "Error fetching category", error: error.message });
  }
};
