import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";
import Category from "./categoryModel.js";

const Vehicle = sequelize.define(
  "Vehicle",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    category_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        field: "category_id",
        key: "id",
      },
    },
    brand: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    model: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    year: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    number_plate: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    daily_rate: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM(
        "available",
        "rented",
        "maintenance",
        "booked",
        "unavailable",
      ),
      allowNull: false,
      defaultValue: "available",
    },
  },
  { timestamps: true, paraoid: true },
);

// Define associations
Vehicle.belongsTo(Category, { foreignKey: "category_id" });
Category.hasMany(Vehicle, { foreignKey: "category_id" });

export default Vehicle;
