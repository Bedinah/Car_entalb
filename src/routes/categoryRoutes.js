import { Router } from "express";
import {
  CreateCategory,
  GetAllCategories,
  GetOneCategory,
  DeleteCategory,
  UpdateCategory,
} from "../controllers/categories.js";
import { validate } from "../middlewares/midleware.js";
import CategorySchema from "../validations/Categories.js";

const CategoriesRoutes = Router();

CategoriesRoutes.post("/", validate(CategorySchema.create), CreateCategory);
CategoriesRoutes.get("/all", GetAllCategories);
CategoriesRoutes.get(
  "/one/:id",
  validate(CategorySchema.id, "params"),
  GetOneCategory,
);
CategoriesRoutes.patch(
  "/:id",
  validate(CategorySchema.id, "params"),
  UpdateCategory,
);
CategoriesRoutes.patch(
  "/:id",
  validate(CategorySchema.id, "params"),
  DeleteCategory,
);
export default CategoriesRoutes;
