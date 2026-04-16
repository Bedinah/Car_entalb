import Joi from "joi";

const CategorySchema = {
  create: Joi.object({
    name: Joi.string().required().min(3).max(100).trim(),
    description: Joi.string().optional().max(1000).trim().allow("", null),
  }),

  update: Joi.object({
    name: Joi.string().min(3).max(100).trim(),
    description: Joi.string().max(1000).trim().allow("", null),
  }).min(1),

  id: Joi.object({
    id: Joi.string().required().uuid(),
  }),
};
export default CategorySchema;
