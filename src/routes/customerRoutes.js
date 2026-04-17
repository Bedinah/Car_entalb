import { Router } from "express";
import {
  CreateCustomers,
  GetAllCustomers,
  GetOneCustomers,
  UpdateCustomers,
  DeleteCustomers,
} from "../controllers/customers.js";
import { validate } from "../middlewares/midleware.js";
import CustomerSchema from "../validations/Customers.js";

const CustomerRoutes = Router();

CustomerRoutes.post("/", validate(CustomerSchema.create), CreateCustomers);
CustomerRoutes.get("/all", GetAllCustomers);
CustomerRoutes.get(
  "/one/:id",
  validate(CustomerSchema.id, "params"),
  GetOneCustomers,
);
CustomerRoutes.patch(
  "/:id",
  validate(CustomerSchema.id, "params"),
  UpdateCustomers,
);
CustomerRoutes.delete(
  "/:id",
  validate(CustomerSchema.id, "params"),
  DeleteCustomers,
);
export default CustomerRoutes;
