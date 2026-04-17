import Joi from "joi";

const customerValidation = {
  create: Joi.object({
    first_name: Joi.string()
      .required()
      .min(2)
      .max(50)
      .trim()
      .pattern(/^[A-Za-z\s\-']+$/)
      .messages({
        "string.empty": "First name is required",
        "string.min": "First name must be at least 2 characters long",
        "string.max": "First name cannot exceed 50 characters",
        "string.pattern.base":
          "First name can only contain letters, spaces, hyphens, and apostrophes",
        "any.required": "First name is required",
      }),

    last_name: Joi.string()
      .required()
      .min(2)
      .max(50)
      .trim()
      .pattern(/^[A-Za-z\s\-']+$/)
      .messages({
        "string.empty": "Last name is required",
        "string.min": "Last name must be at least 2 characters long",
        "string.max": "Last name cannot exceed 50 characters",
        "string.pattern.base":
          "Last name can only contain letters, spaces, hyphens, and apostrophes",
        "any.required": "Last name is required",
      }),

    nid: Joi.string().required().min(5).max(50).trim().messages({
      "string.empty": "NID is required",
      "string.min": "NID must be at least 5 characters long",
      "string.max": "NID cannot exceed 100 characters",
      "any.required": "NID is required",
    }),

    phone: Joi.string()
      .required()
      .pattern(
        /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}[-\s\.]?[0-9]{1,9}$/,
      )
      .min(10)
      .max(20)
      .messages({
        "string.empty": "Phone number is required",
        "string.pattern.base":
          "Phone number must be a valid format (e.g., +250700888888, 250-456-7890)",
        "string.min": "Phone number must be at least 10 characters",
        "string.max": "Phone number cannot exceed 20 characters",
        "any.required": "Phone number is required",
      }),

    email: Joi.string()
      .required()
      .email({
        minDomainSegments: 2,
        tlds: {
          allow: [
            "com",
            "net",
            "org",
            "co",
            "io",
            "uk",
            "us",
            "de",
            "fr",
            "jp",
            "cn",
            "in",
            "br",
            "au",
            "ca",
            "edu",
            "gov",
          ],
        },
      })
      .max(100)
      .lowercase()
      .trim()
      .messages({
        "string.empty": "Email is required",
        "string.email": "Email must be a valid email address",
        "string.max": "Email cannot exceed 100 characters",
        "any.required": "Email is required",
      }),
  }),

  // For update (PATCH)
  update: Joi.object({
    first_name: Joi.string()
      .min(2)
      .max(50)
      .trim()
      .pattern(/^[A-Za-z\s\-']+$/)
      .messages({
        "string.min": "First name must be at least 2 characters long",
        "string.max": "First name cannot exceed 50 characters",
        "string.pattern.base":
          "First name can only contain letters, spaces, hyphens, and apostrophes",
      }),

    last_name: Joi.string()
      .min(2)
      .max(50)
      .trim()
      .pattern(/^[A-Za-z\s\-']+$/)
      .messages({
        "string.min": "Last name must be at least 2 characters long",
        "string.max": "Last name cannot exceed 50 characters",
        "string.pattern.base":
          "Last name can only contain letters, spaces, hyphens, and apostrophes",
      }),

    phone: Joi.string()
      .pattern(
        /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}[-\s\.]?[0-9]{1,9}$/,
      )
      .min(10)
      .max(20)
      .messages({
        "string.pattern.base":
          "Phone number must be a valid format (e.g., +1234567890, 123-456-7890)",
        "string.min": "Phone number must be at least 10 characters",
        "string.max": "Phone number cannot exceed 20 characters",
      }),

    email: Joi.string()
      .email({ minDomainSegments: 2 })
      .max(100)
      .lowercase()
      .trim()
      .messages({
        "string.email":
          "Email must be a valid email address (e.g., user@example.com)",
        "string.max": "Email cannot exceed 100 characters",
      }),
  }).min(1), // At least one field must be provided for update

  // For ID parameter validation
  id: Joi.object({
    id: Joi.string().required().uuid().messages({
      "string.empty": "Customer ID is required",
      "string.guid": "Customer ID must be a valid UUID",
      "any.required": "Customer ID is required",
    }),
  }),

  // For email check (before update/creation)
  email: Joi.object({
    email: Joi.string()
      .required()
      .email({ minDomainSegments: 2 })
      .max(100)
      .lowercase()
      .trim()
      .messages({
        "string.empty": "Email is required",
        "string.email": "Email must be a valid email address",
        "any.required": "Email is required",
      }),
  }),

  // For phone check
  phone: Joi.object({
    phone: Joi.string()
      .required()
      .pattern(
        /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}[-\s\.]?[0-9]{1,9}$/,
      )
      .min(10)
      .max(20)
      .messages({
        "string.empty": "Phone number is required",
        "string.pattern.base": "Phone number must be a valid format",
        "any.required": "Phone number is required",
      }),
  }),
};

export default customerValidation;
