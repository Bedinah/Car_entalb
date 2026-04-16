import Rental from "../models/rentalsModel.js";
import Vehicle from "../models/vehiclesModel.js";
import Customer from "../models/customerModel.js";
import {
  rentalCreateSchema,
  rentalUpdateSchema,
} from "../validations/Rental.js";
import { CalculateTotalCost } from "../utils/helper.js";

export const CreateRental = async (data) => {
  // Validate input
  const { error, value } = rentalCreateSchema.validate(data);
  if (error) throw new Error(`Validation error: ${error.details[0].message}`);

  const vehicle = await Vehicle.findByPk(value.vehicleId);
  if (!vehicle) throw new Error("Vehicle not found");

  const customer = await Customer.findByPk(value.customerId);
  if (!customer) throw new Error("Customer not found");

  if (vehicle.status !== "Available") {
    throw new Error("Vehicle is not available for rent");
  }

  // Calculate total cost
  const total_cost = await CalculateTotalCost(
    value.vehicleId,
    value.start_date,
    value.end_date,
  );

  const rental = await Rental.create({
    ...value,
    total_cost,
  });

  await vehicle.update({ status: "Rented" });

  return rental;
};

export const GetAllRentals = async (filters = {}) => {
  const whereClause = { isDeleted: false };
  if (filters.vehicleId) whereClause.vehicleId = filters.vehicleId;
  if (filters.customerId) whereClause.customerId = filters.customerId;

  const rentals = await Rental.findAll({
    where: whereClause,
    include: [
      {
        model: Vehicle,
        attributes: [
          "id",
          "brand",
          "model",
          "number_plate",
          "daily_rate",
          "status",
        ],
      },
      {
        model: Customer,
        attributes: ["id", "firstName", "lastName", "NID", "phone", "email"],
      },
    ],
    order: [["createdAt", "DESC"]],
  });
  return rentals;
};

export const GetRentalById = async (id) => {
  const rental = await Rental.findOne({
    where: { id, isDeleted: false },
    include: [
      {
        model: Vehicle,
        attributes: ["id", "brand", "model", "number_plate", "daily_rate"],
      },
      {
        model: Customer,
        attributes: ["id", "firstName", "lastName", "email", "phone", "NID"],
      },
    ],
  });
  if (!rental) throw new Error("Rental not found");
  return rental;
};

export const UpdateRental = async (id, data) => {
  const rental = await this.getRentalById(id);

  const { error, value } = rentalUpdateSchema.validate(data);
  if (error) throw new Error(`Validation error: ${error.details[0].message}`);

  // If dates or vehicle changes, recalculate total_cost
  let newTotalCost = rental.total_cost;
  const vehicleId = value.vehicleId || rental.vehicleId;
  const startDate = value.start_date || rental.start_date;
  const endDate = value.end_date || rental.end_date;

  if (value.start_date || value.end_date || value.vehicleId) {
    newTotalCost = await calculateTotalCost(vehicleId, startDate, endDate);
  }

  await rental.update({
    ...value,
    total_cost: newTotalCost,
  });

  // If vehicle changed, update old vehicle status and new vehicle status (optional)
  if (value.vehicleId && value.vehicleId !== rental.vehicleId) {
    const oldVehicle = await Vehicle.findByPk(rental.vehicleId);
    if (oldVehicle) await oldVehicle.update({ status: "Available" });
    const newVehicle = await Vehicle.findByPk(value.vehicleId);
    if (newVehicle) await newVehicle.update({ status: "Rented" });
  }

  return rental;
};

export const DeleteRental = async (id) => {
  const rental = await this.getRentalById(id);

  // Before soft-delete, set the associated vehicle back to "Available"
  const vehicle = await Vehicle.findByPk(rental.vehicleId);
  if (vehicle && vehicle.status === "Rented") {
    await vehicle.update({ status: "Available" });
  }

  await rental.update({ isDeleted: true });
  return { message: "Rental deleted successfully" };
};
