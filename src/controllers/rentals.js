import * as rentalService from "../services/RentalService.js";

export const CreateRental = async (req, res, next) => {
  try {
    const rental = await rentalService.CreateRental(req.body);
    res
      .status(201)
      .json({ success: true, message: "Rental created", data: rental });
  } catch (error) {
    next(error);
  }
};

export const GetAllRentals = async (req, res, next) => {
  try {
    const { vehicleId, customerId } = req.query;
    const rentals = await rentalService.GetAllRentals({
      vehicleId,
      customerId,
    });
    res
      .status(200)
      .json({ success: true, data: rentals, count: rentals.length });
  } catch (error) {
    next(error);
  }
};

export const GetRentalById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const rental = await rentalService.GetRentalById(id);
    res.status(200).json({ success: true, data: rental });
  } catch (error) {
    next(error);
  }
};

export const UpdateRental = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updated = await rentalService.UpdateRental(id, req.body);
    res
      .status(200)
      .json({ success: true, message: "Rental updated", data: updated });
  } catch (error) {
    next(error);
  }
};

export const DeleteRental = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await rentalService.DeleteRental(id);
    res.status(200).json({ success: true, message: result.message });
  } catch (error) {
    next(error);
  }
};
