import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";
import Vehicle from "./vehiclesModel.js";
import Customer from "./customerModel.js";

const Rental = sequelize.define(
  "Rental",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    vehicleId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        field: "vehicle_id",
        key: "id",
      },
    },
    customerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        field: "customer_id",
        key: "id",
      },
    },
    start_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    end_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    total_cost: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("Pending", "Paid", "Cancelled"),
      allowNull: false,
      defaultValue: "Pending",
    },
    isDeleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  { timestamps: true },
);

// Define associations
Rental.belongsTo(Customer, { foreignKey: "customerId" });
Rental.belongsTo(Vehicle, { foreignKey: "vehicleId" });
Customer.hasMany(Rental, { foreignKey: "customerId" });
Vehicle.hasMany(Rental, { foreignKey: "vehicleId" });

export default Rental;
