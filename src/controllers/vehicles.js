import * as vehicleService from "../services/VehicalService.js";

export const CreateVehicleController = async (req, res) => {
  try {
    const vehicle = await vehicleService.CreateVehicle(req.body);
    res.status(201).json({
      success: true,
      message: "Vehicle created successfully",
      data: vehicle,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const GetAllVehicleController = async (req, res, next) => {
  try {
    const { status, brand, model, dailyRate } = req.query;
    const filters = { status, brand, model, dailyRate };
    const vehicles = await vehicleService.GetAllVehicles(filters);
    res.status(200).json({
      success: true,
      data: vehicles,
      count: vehicles.length,
    });
  } catch (error) {
    next(error);
  }
};

export const GetVehicleByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const vehicle = await vehicleService.GetVehicleById(id);
    res.status(200).json({
      success: true,
      data: vehicle,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

export const UpdateVehicleController = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await vehicleService.UpdateVehicle(id, req.body);
    res.status(200).json({
      success: true,
      message: "Vehicle updated successfully",
      data: updated,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const DeleteVehicleController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await vehicleService.DeleteVehicle(id);
    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};
