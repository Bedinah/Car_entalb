import Joi from "joi";

const VehicleSchema = Joi.object({
  brand: Joi.string().trim().min(2).max(50).required().messages({
    "string.empty": "Brand is required",
    "string.min": "Brand must be at least 2 characters",
    "string.max": "Brand cannot exceed 50 characters",
  }),

  model: Joi.string().trim().min(1).max(50).required().messages({
    "string.empty": "Model is required",
    "string.min": "Model must be at least 1 character",
  }),
  category_id: Joi.string().uuid().required(),

  number_plate: Joi.string()
    .trim()
    .uppercase()
    .pattern(/^[A-Z0-9]{5,15}$/)
    .required()
    .messages({
      "string.empty": "Number plate is required",
      "string.pattern.base":
        "Number plate must be 5-15 alphanumeric characters (no spaces)",
    }),

  daily_rate: Joi.number()
    .positive()
    .precision(2)
    .min(0.01)
    .required()
    .messages({
      "number.base": "Daily rate must be a number",
      "number.positive": "Daily rate must be positive",
      "number.min": "Daily rate must be at least 0.01",
      "any.required": "Daily rate is required",
    }),

  year: Joi.number()
    .integer()
    .min(1886)
    .max(new Date().getFullYear() + 1)
    .required()
    .messages({
      "number.base": "Year must be a number",
      "number.integer": "Year must be an integer",
      "number.min": "Year cannot be before 1886",
      "number.max": `Year cannot exceed ${new Date().getFullYear() + 1}`,
    }),
});
export default VehicleSchema;
