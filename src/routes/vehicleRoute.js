import { Router } from "express";
import {
  CreateVehicleController,
  GetAllVehicleController,
  GetVehicleByIdController,
  UpdateVehicleController,
  DeleteVehicleController,
} from "../controllers/vehicles.js";

const VehicleRoutes = Router();

VehicleRoutes.post("/", CreateVehicleController);
VehicleRoutes.get("/all", GetAllVehicleController);
VehicleRoutes.get("/:id", GetVehicleByIdController);
VehicleRoutes.patch("/:id", UpdateVehicleController);
VehicleRoutes.patch("/:id", DeleteVehicleController);

export default VehicleRoutes;
