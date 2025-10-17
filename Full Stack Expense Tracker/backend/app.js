const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sequelize = require("./db");
const User = require("./models/User");
const Expense = require("./models/Expense");
const authRoutes = require("./routes/auth");
const expenseRoutes = require("./routes/expenses");

const app = express();
app.use(express.json());
app.use(cors());

// Sync DB
sequelize.sync({ alter: true }).then(() => console.log("✅ Database synced"));

app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);

app.listen(process.env.PORT, () => console.log(`🚀 Server running on port ${process.env.PORT}`));
