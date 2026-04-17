import { Router } from "express";
import {
  CreateCategories,
  GetAllCategories,
  GetOneCategories,
  DeleteCategories,
  UpdateCategories,
} from "../controllers/categories.js";
import { validate } from "../middlewares/midleware.js";
import CategorySchema from "../validations/Categories.js";

const CategoriesRoutes = Router();

CategoriesRoutes.post("/", validate(CategorySchema.create), CreateCategories);
CategoriesRoutes.get("/all", GetAllCategories);
CategoriesRoutes.get(
  "/one/:id",
  validate(CategorySchema.id, "params"),
  GetOneCategories,
);
CategoriesRoutes.patch(
  "/:id",
  validate(CategorySchema.id, "params"),
  UpdateCategories,
);
CategoriesRoutes.delete(
  "/:id",
  validate(CategorySchema.id, "params"),
  DeleteCategories,
);
export default CategoriesRoutes;
