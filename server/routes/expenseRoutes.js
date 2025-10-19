import express from "express";
import Day from "../models/Day.js";

const router = express.Router();

// 🔹 Get all days
router.get("/", async (req, res) => {
  try {
    const days = await Day.find();
    res.json(days);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Add new day
router.post("/", async (req, res) => {
  try {
    const newDay = new Day(req.body);
    const savedDay = await newDay.save();
    res.status(201).json(savedDay);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 🔹 Delete a day
router.delete("/:id", async (req, res) => {
  try {
    await Day.findByIdAndDelete(req.params.id);
    res.json({ message: "Day deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Add an expense to a day
router.post("/:id/expenses", async (req, res) => {
  try {
    const day = await Day.findById(req.params.id);
    if (!day) return res.status(404).json({ error: "Day not found" });

    day.expenses.push(req.body);
    const updatedDay = await day.save();
    res.json(updatedDay);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Update an expense in a day
// 🔹 Update an expense in a day
router.put("/:dayId/expenses/:expenseId", async (req, res) => {
  try {
    const day = await Day.findById(req.params.dayId);
    if (!day) return res.status(404).json({ error: "Day not found" });

    const expense = day.expenses.id(req.params.expenseId);
    if (!expense) return res.status(404).json({ error: "Expense not found" });

    // Update fields
    expense.title = req.body.title || expense.title;
    expense.category = req.body.category || expense.category;
    expense.amount = req.body.amount || expense.amount;
    expense.notes = req.body.notes || expense.notes;

    day.markModified("expenses");
    const updatedDay = await day.save();

    res.json(updatedDay); // ✅ Send back full updated day
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 🔹 Delete an expense
router.delete("/:dayId/expenses/:expenseId", async (req, res) => {
  try {
    const day = await Day.findById(req.params.dayId);
    if (!day) return res.status(404).json({ error: "Day not found" });

    day.expenses.id(req.params.expenseId).deleteOne();
    const updatedDay = await day.save();
    res.json(updatedDay);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
