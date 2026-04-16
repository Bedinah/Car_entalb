import { Router } from "express";
import {
  CreateCustomer,
  GetAllCustomers,
  GetOneCustomer,
  UpdateCustomer,
  DeleteCustomer,
} from "../controllers/customers.js";
import { validate } from "../middlewares/midleware.js";
import CustomerSchema from "../validations/Customers.js";

const CustomerRoutes = Router();

CustomerRoutes.post("/", validate(CustomerSchema.create), CreateCustomer);
CustomerRoutes.get("/all", GetAllCustomers);
CustomerRoutes.get(
  "/one/:id",
  validate(CustomerSchema.id, "params"),
  GetOneCustomer,
);
CustomerRoutes.patch(
  "/:id",
  validate(CustomerSchema.id, "params"),
  UpdateCustomer,
);
CustomerRoutes.patch(
  "/:id",
  validate(CustomerSchema.id, "params"),
  DeleteCustomer,
);
export default CustomerRoutes;
