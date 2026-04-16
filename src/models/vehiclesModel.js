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
    categoryId: {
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
        "Available",
        "Rented",
        "Maintenance",
        "Booked",
        "Unavailable",
      ),
      allowNull: false,
      defaultValue: "Available",
    },
    isDeleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  { timestamps: true },
);

// Define associations
Vehicle.belongsTo(Category, { foreignKey: "categoryId" });
Category.hasMany(Vehicle, { foreignKey: "categoryId" });

export default Vehicle;
