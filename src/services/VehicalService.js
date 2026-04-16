import { Op } from "sequelize";
import Vehicle from "../models/vehiclesModel.js";
import Category from "../models/categoryModel.js";
import VehicleSchema from "../validations/Vehicles.js";

// Add a new vehicle
export const CreateVehicle = async (data) => {
  // Validate input
  const { error, value } = VehicleSchema.validate(data);
  if (error) {
    throw new Error(`Validation error: ${error.details[0].message}`);
  }
  // Avoid duplicate number_plate
  const existing = await Vehicle.findOne({
    where: { number_plate: value.number_plate },
  });
  if (existing) {
    throw new Error("Vehicle with this number plate already exists");
  }
  const vehicle = await Vehicle.create(value);
  return vehicle;
};

// Get all vehicles
export const GetAllVehicles = async (filters = {}) => {
  const whereClause = { isDeleted: false };

  if (filters.status) {
    whereClause.status = filters.status;
  }
  if (filters.brand) {
    whereClause.brand = { [Op.iLike]: `%${filters.brand}%` };
  }
  if (filters.model) {
    whereClause.model = { [Op.iLike]: `%${filters.model}%` };
  }
  if (filters.dailyRate) {
    whereClause.daily_rate = { [Op.gte]: filters.dailyRateailyRate };
  }
  const vehicles = await Vehicle.findAll({
    where: whereClause,
    include: [
      {
        model: Category,
        attributes: ["id", "name"],
      },
    ],
    order: [["createdAt", "DESC"]],
  });
  return vehicles;
};

// Get single vehicle by ID
export const GetVehicleById = async (id) => {
  const vehicle = await Vehicle.findOne({
    where: { id, isDeleted: false },
    include: [{ model: Category, attributes: ["id", "name"] }],
  });
  if (!vehicle) {
    throw new Error("Vehicle not found");
  }
  return vehicle;
};

// Update vehicle
export const UpdateVehicle = async (id, data) => {
  const vehicle = await Vehicle.findByPk(id);
  if (!vehicle) {
    const error = new Error("Vehicle not found");
    error.statusCode = 404;
    throw error;
  }
  if (data.number_plate && data.number_plate !== vehicle.number_plate) {
    const existing = await Vehicle.findOne({
      where: { number_plate: data.number_plate },
    });
    if (existing) {
      throw new Error("Vehicle with this number plate already exists");
    }
  }
  await vehicle.update({ ...data });
  return vehicle;
};

export const DeleteVehicle = async (id) => {
  const vehicle = await Vehicle.findByPk(id);
  if (!vehicle || vehicle.isDeleted) {
    const error = new Error("Vehicle not found!");
    error.statusCode = 404;
    throw error;
  }
  vehicle.isDeleted = true;
  await vehicle.save();
  return { message: "Vehicle deleted successfully" };
};
