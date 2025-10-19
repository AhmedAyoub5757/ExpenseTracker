import express from "express";
import Day from "../models/Day.js";

const router = express.Router();

// Get all days
router.get("/", async (req, res) => {
  try {
    const days = await Day.find();
    res.json(days);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create new day
router.post("/", async (req, res) => {
  try {
    const { dayTitle, date } = req.body;
    const day = new Day({ dayTitle, date, expenses: [] });
    await day.save();
    res.json(day);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Add expense to a day
router.post("/:dayId/expenses", async (req, res) => {
  try {
    const { dayId } = req.params;
    const { title, category, amount, notes } = req.body;
    const day = await Day.findById(dayId);
    if (!day) return res.status(404).json({ error: "Day not found" });

    day.expenses.push({ title, category, amount, notes });
    await day.save();
    res.json(day);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update expense
router.put("/:dayId/expenses/:expenseId", async (req, res) => {
  try {
    const { dayId, expenseId } = req.params;
    const { title, category, amount, notes } = req.body;

    const day = await Day.findById(dayId);
    if (!day) return res.status(404).json({ error: "Day not found" });

    const expense = day.expenses.id(expenseId);
    if (!expense) return res.status(404).json({ error: "Expense not found" });

    expense.title = title;
    expense.category = category;
    expense.amount = amount;
    expense.notes = notes;

    await day.save();
    res.json(day);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete expense
router.delete("/:dayId/expenses/:expenseId", async (req, res) => {
  try {
    const { dayId, expenseId } = req.params;

    const day = await Day.findById(dayId);
    if (!day) return res.status(404).json({ error: "Day not found" });

    day.expenses.id(expenseId).remove();
    await day.save();
    res.json(day);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
