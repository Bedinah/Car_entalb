import Customer from "../models/customerModel.js";
import { Op } from "sequelize";

export const CreateCustomerService = async (data) => {
  const { firstName, lastName, NID, phone, email } = data;
  // Check if email, phone, or NID already exists
  const fields = ["email", "phone", "NID"];
  const existingCustomer = await Customer.findOne({
    where: { [Op.or]: fields.map((f) => ({ [f]: data[f] })) },
  });
  if (existingCustomer) {
    const duplicateField = fields.find((f) => existingCustomer[f] === data[f]);
    const error = new Error(
      `Customer with this ${duplicateField} already exists`,
    );
    error.statusCode = 409;
    throw error;
  }
  return await Customer.create({
    firstName,
    lastName,
    NID,
    phone,
    email,
  });
};

export const GetAllCustomerService = async () => {
  const customers = await Customer.findAll({ where: { isDeleted: false } });
  return customers;
};

// get customer by id service
export const GetCustomerByIdService = async (id) => {
  const customer = await Customer.findByPk(id);
  if (!customer) {
    const error = new Error("Customer not found");
    error.statusCode = 404;
    throw error;
  }
  return customer;
};

// update customer service
export const UpdateCustomerService = async (id, data) => {
  const customer = await Customer.findByPk(id);
  if (!customer) {
    const error = new Error("Customer not found");
    error.statusCode = 404;
    throw error;
  }
  await customer.update({
    ...data,
  });
  return customer;
};

// delete customer service
export const DeleteCustomerService = async (id) => {
  const customer = await Customer.findByPk(id);
  if (!customer || customer.isDeleted) {
    const error = new Error("Customer not found");
    error.statusCode = 404;
    throw error;
  }
  customer.isDeleted = true;
  await customer.save();
  return customer;
};
