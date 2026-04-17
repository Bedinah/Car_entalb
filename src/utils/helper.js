import Vehicle from "../models/vehiclesModel.js";

// Rental total_cost
export const CalculateTotalCost = async (vehicle_id, start_date, end_date) => {
  const vehicle = await Vehicle.findByPk(vehicle_id);
  if (!vehicle) throw new Error("Vehicle not found");

  const start = new Date(start_date);
  const end = new Date(end_date);
  const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
  if (days <= 0) throw new Error("End date must be after start date");

  return days * vehicle.daily_rate;
};
