import { Router } from "express";
import sequelize from "../config/database.js";
import CategoriesRoutes from "./categoryRoutes.js";
import CustomerRoutes from "./customerRoutes.js";
import VehicleRoutes from "./vehicleRoute.js";
import RentRoute from "./rentRoutes.js";

// Syncs the model to the database — creates the "Vehicles" table if it doesn't exist.
sequelize.sync({}).then(() => {
  console.log("vehicles table is ready.");
});

const routes = Router();

routes.use("/category", CategoriesRoutes);
routes.use("/customer", CustomerRoutes);
routes.use("/vehicle", VehicleRoutes);
routes.use("/rent", RentRoute);

export default routes;
