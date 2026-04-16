import Category from "../models/categoryModel.js";

// create category service
export const CreateCategoryService = async (data) => {
  const { name, daily_rate, description } = data;
  const existing = await Category.findOne({ where: { name } });
  if (existing) {
    const error = new Error("Vehicle category with this name already exists");
    error.statusCode = 409;
    throw error;
  }
  return await Category.create({
    name,
    daily_rate,
    description: description || null,
  });
};

// get all categories service
export const GetAllCategoriesService = async () => {
  const categories = await Category.findAll({ where: { isDeleted: false } });
  return categories;
};

// get category by id service
export const GetCategoryByIdService = async (id) => {
  const category = await Category.findByPk(id);
  if (!category) {
    const error = new Error("Vehicle category not found");
    error.statusCode = 404;
    throw error;
  }
  return category;
};

// update category service
export const UpdateCategoryService = async (id, data) => {
  const category = await Category.findByPk(id);
  if (!category) {
    const error = new Error("Vehicle category not found");
    error.statusCode = 404;
    throw error;
  }
  if (data.name && data.name !== category.name) {
    const existing = await Category.findOne({
      where: { name: data.name },
    });

    if (existing) {
      const error = new Error("Category with this name already exists");
      error.statusCode = 409;
      throw error;
    }
  }
  await category.update({
    ...data,
    description: data.description ?? category.description,
  });
  return category;
};

// delete category service
export const DeleteCategoryService = async (id) => {
  const category = await Category.findByPk(id);
  if (!category || category.isDeleted) {
    const error = new Error("Vehicle category not found");
    error.statusCode = 404;
    throw error;
  }
  category.isDeleted = true;
  await category.save();
  return category;
};
