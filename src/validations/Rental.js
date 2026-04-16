// validations/rentalValidation.js
import Joi from "joi";

export const rentalCreateSchema = Joi.object({
  vehicleId: Joi.string().uuid().required(),
  customerId: Joi.string().uuid().required(),
  start_date: Joi.date().iso().required(),
  end_date: Joi.date()
    .iso()
    .greater(Joi.ref("start_date"))
    .required()
    .messages({ "date.greater": "End date must be after start date" }),
});

export const rentalUpdateSchema = Joi.object({
  vehicleId: Joi.string().uuid().optional(),
  customerId: Joi.string().uuid().optional(),
  start_date: Joi.date().iso().optional(),
  end_date: Joi.date().iso().greater(Joi.ref("start_date")).optional(),
});
