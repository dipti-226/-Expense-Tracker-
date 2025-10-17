const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const User = require("./User");

const Expense = sequelize.define("Expense", {
  category: { type: DataTypes.STRING, allowNull: false },
  amount: { type: DataTypes.DECIMAL, allowNull: false },
  comments: { type: DataTypes.STRING },
  createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  updatedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

Expense.belongsTo(User, { foreignKey: "userId" });

module.exports = Expense;
