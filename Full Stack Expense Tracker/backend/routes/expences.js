const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Expense = require("../models/Expense");

// Auth Middleware
const authMiddleware = (req, res, next) => {
  const token = req.header("Authorization");
  if (!token) return res.status(401).send("Access denied");
  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch {
    res.status(400).send("Invalid token");
  }
};

// Get Expenses
router.get("/", authMiddleware, async (req, res) => {
  const expenses = await Expense.findAll({
    where: { userId: req.user.id },
    order: [["createdAt", "DESC"]]
  });
  res.json(expenses);
});

// Add Expense
router.post("/", authMiddleware, async (req, res) => {
  const { category, amount, comments } = req.body;
  const exp = await Expense.create({ category, amount, comments, userId: req.user.id });
  res.json(exp);
});

// Edit Expense
router.put("/:id", authMiddleware, async (req, res) => {
  const { category, amount, comments } = req.body;
  const exp = await Expense.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!exp) return res.status(404).send("Expense not found");

  exp.category = category;
  exp.amount = amount;
  exp.comments = comments;
  exp.updatedAt = new Date();
  await exp.save();
  res.json(exp);
});

// Delete Expense
router.delete("/:id", authMiddleware, async (req, res) => {
  const exp = await Expense.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!exp) return res.status(404).send("Expense not found");

  await exp.destroy();
  res.json({ message: "Expense deleted" });
});

module.exports = router;
