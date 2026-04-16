import { Router } from "express";
import * as rentalController from "../controllers/rentals.js";

const RentRoute = Router();

RentRoute.post("/", rentalController.CreateRental);
RentRoute.get("/all", rentalController.GetAllRentals);
RentRoute.get("/:id", rentalController.GetRentalById);
RentRoute.patch("/:id", rentalController.UpdateRental);
RentRoute.patch("/:id", rentalController.DeleteRental);

export default RentRoute;
