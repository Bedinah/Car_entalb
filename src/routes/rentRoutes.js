import { Router } from "express";
import * as rentalController from "../controllers/rentals.js";

const RentRoute = Router();

RentRoute.post("/", rentalController.CreateRentals);
RentRoute.get("/all", rentalController.GetAllRentals);
RentRoute.get("/:id", rentalController.GetRentalByIds);
RentRoute.patch("/:id", rentalController.UpdateRentals);
RentRoute.delete("/:id", rentalController.DeleteRentals);

export default RentRoute;
