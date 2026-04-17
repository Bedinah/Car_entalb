import { Router } from "express";
import {
  CreateVehicles,
  GetAllVehicles,
  GetVehicles,
  UpdateVehicles,
  DeleteVehicles,
} from "../controllers/vehicles.js";

const VehicleRoutes = Router();

VehicleRoutes.post("/", CreateVehicles);
VehicleRoutes.get("/all", GetAllVehicles);
VehicleRoutes.get("/:id", GetVehicles);
VehicleRoutes.patch("/:id", UpdateVehicles);
VehicleRoutes.delete("/:id", DeleteVehicles);

export default VehicleRoutes;
