import Customer from "../models/customerModel.js";
import {
  CreateCustomerService,
  GetAllCustomerService,
  GetCustomerByIdService,
  UpdateCustomerService,
  DeleteCustomerService,
} from "../services/CustomerService.js";

export const CreateCustomer = async (req, res, next) => {
  try {
    const customer = await CreateCustomerService(req.body);
    res.status(201).json({
      message: "Customer created successfully",
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

export const GetAllCustomers = async (req, res, next) => {
  try {
    const customers = await GetAllCustomerService();
    res.status(200).json({
      message: "Customers retrieved successfully",
      data: customers,
      count: customers.length,
    });
  } catch (error) {
    next(error);
  }
};

// get customer by id
export const GetOneCustomer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const customer = await GetCustomerByIdService(id);
    res.status(200).json({
      message: "Customer retrieved successfully",
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

// update customer
export const UpdateCustomer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedData = await UpdateCustomerService(id, req.body);
    res.status(200).json({
      message: "Customer updated successfully",
      data: updatedData,
    });
  } catch (error) {
    next(error);
  }
};

// delete customer
export const DeleteCustomer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const customer = await DeleteCustomerService(id);
    res.status(200).json({
      message: "Customer deleted successfully",
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};
