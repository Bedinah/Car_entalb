import Customer from "../models/customerModel.js";
import { Op } from "sequelize";

export const CreateCustomerService = async (data) => {
  const { first_name, last_name, nid, phone, email } = data;
  // Check if email, phone, or NID already exists
  const fields = ["email", "phone", "nid"];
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
    first_name,
    last_name,
    nid,
    phone,
    email,
  });
};

export const GetAllCustomerService = async () => {
  const customers = await Customer.findAll();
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
  // check duplicate
  if (data.nid && data.nid !== customer.nid) {
    const existingNid = Customer.findOne({ where: { nid: data.nid } });
    if (existingNid) {
      const error = new Error("Customer with this NID arleady exist");
      error.statusCode = 409;
      throw error;
    }
  }

  await customer.update({
    ...data,
  });
  return customer;
};

// delete customer service
export const DeleteCustomerService = async (id) => {
  const customer = await Customer.findByPk(id);
  if (!customer) {
    const error = new Error("Customer not found");
    error.statusCode = 404;
    throw error;
  }
  await customer.destroy();
};
