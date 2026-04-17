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

  const vehicle = await Vehicle.findByPk(value.vehicle_id);
  if (!vehicle) throw new Error("Vehicle not found");

  const customer = await Customer.findByPk(value.customer_id);
  if (!customer) throw new Error("Customer not found");

  if (vehicle.status !== "available") {
    throw new Error("Vehicle is not available for rent");
  }

  // Calculate total cost
  const total_cost = await CalculateTotalCost(
    value.vehicle_id,
    value.start_date,
    value.end_date,
  );

  const rental = await Rental.create({
    ...value,
    total_cost,
  });

  await vehicle.update({ status: "rented" });

  return rental;
};

export const GetAllRentals = async (filters = {}) => {
  const whereClause = {};
  if (filters.vehicle_id) whereClause.vehicle_id = filters.vehicle_id;
  if (filters.customer_id) whereClause.customer_id = filters.customer_id;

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
        attributes: ["id", "first_name", "last_name", "nid", "phone", "email"],
      },
    ],
    order: [["createdAt", "DESC"]],
  });
  return rentals;
};

export const GetRentalById = async (id) => {
  const rental = await Rental.findOne({
    where: { id },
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
        attributes: ["id", "first_name", "last_name", "email", "phone", "nid"],
      },
    ],
  });
  if (!rental) throw new Error("Rental not found");
  return rental;
};

export const UpdateRental = async (id, data) => {
  const rental = await Rental.findByPk(id);

  const { error, value } = rentalUpdateSchema.validate(data);
  if (error) throw new Error(`Validation error: ${error.details[0].message}`);

  // If dates or vehicle changes, recalculate total_cost
  let newTotalCost = rental.total_cost;
  const vehicleId = value.vehicle_id || rental.vehicle_id;
  const startDate = value.start_date || rental.start_date;
  const endDate = value.end_date || rental.end_date;

  if (value.start_date || value.end_date || value.vehicle_id) {
    newTotalCost = await CalculateTotalCost(vehicleId, startDate, endDate);
  }

  await rental.update({
    ...value,
    total_cost: newTotalCost,
  });

  // If vehicle changed, update old vehicle status and new vehicle status
  if (value.vehicle_id && value.vehicle_id !== rental.vehicle_id) {
    const oldVehicle = await Vehicle.findByPk(rental.vehicle_id);
    if (oldVehicle) await oldVehicle.update({ status: "available" });
    const newVehicle = await Vehicle.findByPk(value.vehicle_id);
    if (newVehicle) await newVehicle.update({ status: "rented" });
  }

  return rental;
};

export const DeleteRental = async (id) => {
  const rental = await Rental.findByPk(id);

  // Before soft-delete, set the associated vehicle back to "Available"
  const vehicle = await Vehicle.findByPk(rental.vehicle_id);
  if (vehicle && vehicle.status === "rented") {
    await vehicle.update({ status: "available" });
  }
  await rental.destroy();
  return { message: "Rental deleted successfully" };
};
