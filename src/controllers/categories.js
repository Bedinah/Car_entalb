import sequelize from "../config/database.js";
import {
  CreateCategoryService,
  GetAllCategoriesService,
  GetCategoryByIdService,
  DeleteCategoryService,
  UpdateCategoryService,
} from "../services/CategoryServices.js";

// Create a new category
export const CreateCategory = async (req, res, next) => {
  try {
    const newCategory = await CreateCategoryService(req.body);
    res.status(201).json({
      message: "Vehicle category created successfully",
      data: newCategory,
    });
  } catch (error) {
    next(error);
  }
};

// Get all categories
export const GetAllCategories = async (req, res, next) => {
  try {
    const categories = await GetAllCategoriesService();
    res.status(200).json({
      message: "Categories retrieved successfully",
      data: categories,
      count: categories.length,
    });
  } catch (error) {
    next(error);
  }
};

// get category by id
export const GetOneCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await GetCategoryByIdService(id);
    res.status(200).json({
      message: "Category retrieved successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

// update category
export const UpdateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedData = await UpdateCategoryService(id, req.body);
    res.status(200).json({
      message: "Category updated successfully",
      data: updatedData,
    });
  } catch (error) {
    next(error);
  }
};

// delete category
export const DeleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await DeleteCategoryService(id);
    res.status(200).json({
      message: "Category deleted successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};
