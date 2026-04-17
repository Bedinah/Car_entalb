// validations/rentalValidation.js
import Joi from "joi";

export const rentalCreateSchema = Joi.object({
  vehicle_id: Joi.string().uuid().required(),
  customer_id: Joi.string().uuid().required(),
  start_date: Joi.date().iso().required(),
  end_date: Joi.date()
    .iso()
    .greater(Joi.ref("start_date"))
    .required()
    .messages({ "date.greater": "End date must be after start date" }),
});

export const rentalUpdateSchema = Joi.object({
  vehicle_id: Joi.string().uuid().optional(),
  customer_id: Joi.string().uuid().optional(),
  start_date: Joi.date().iso().optional(),
  end_date: Joi.date().iso().greater(Joi.ref("start_date")).optional(),
});
