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
    vehicle_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        field: "vehicle_id",
        key: "id",
      },
    },
    customer_id: {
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
      type: DataTypes.ENUM("pending", "paid", "cancelled"),
      allowNull: false,
      defaultValue: "pending",
    },
  },
  { timestamps: true, paranoid: true },
);

// Define associations
Rental.belongsTo(Customer, { foreignKey: "customer_id" });
Rental.belongsTo(Vehicle, { foreignKey: "vehicle_id" });
Customer.hasMany(Rental, { foreignKey: "customer_id" });
Vehicle.hasMany(Rental, { foreignKey: "vehicle_id" });

export default Rental;
