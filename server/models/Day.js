import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  amount: { type: Number, required: true },
  notes: { type: String },
});

const daySchema = new mongoose.Schema({
  dayTitle: { type: String, required: true },
  date: { type: String, required: true },
  expenses: [expenseSchema],
});

export default mongoose.model("Day", daySchema);
