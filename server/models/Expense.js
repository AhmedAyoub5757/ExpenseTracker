import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
  dayTitle: { type: String, required: true },
  date: { type: String, required: true },
  expenses: [
    {
      title: String,
      category: String,
      amount: Number,
      notes: String,
    },
  ],
});

const ExpenseDay = mongoose.model("ExpenseDay", expenseSchema);
export default ExpenseDay;
