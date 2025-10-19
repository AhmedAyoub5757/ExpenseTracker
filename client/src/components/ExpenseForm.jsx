import { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import { v4 as uuidv4 } from "uuid";

const ExpenseForm = () => {
  const { addDay } = useExpenses();

  const [dayTitle, setDayTitle] = useState("");
  const [date, setDate] = useState("");
  const [subExpenses, setSubExpenses] = useState([
    { id: uuidv4(), title: "", category: "", amount: "", notes: "" },
  ]);

  const handleSubChange = (id, field, value) => {
    setSubExpenses((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleAddSubExpense = () => {
    setSubExpenses((prev) => [
      ...prev,
      { id: uuidv4(), title: "", category: "", amount: "", notes: "" },
    ]);
  };

  const handleRemoveSubExpense = (id) => {
    setSubExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!date || !dayTitle) {
      alert("Please enter both Day Title and Date");
      return;
    }

    const validExpenses = subExpenses.filter(
      (s) => s.title && s.amount && s.category
    );

    await addDay(dayTitle, date, null, validExpenses);

    setDayTitle("");
    setDate("");
    setSubExpenses([{ id: uuidv4(), title: "", category: "", amount: "", notes: "" }]);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mb-8">
      <h3 className="text-lg font-semibold mb-4 text-gray-700">
        Add New Day’s Expenses
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Day Title"
            value={dayTitle}
            onChange={(e) => setDayTitle(e.target.value)}
            className="border rounded-lg p-2 w-full"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border rounded-lg p-2 w-full"
          />
        </div>

        {subExpenses.map((sub) => (
          <div
            key={sub.id}
            className="grid sm:grid-cols-5 gap-3 items-center bg-gray-50 p-3 rounded-lg"
          >
            <input
              type="text"
              placeholder="Title"
              value={sub.title}
              onChange={(e) => handleSubChange(sub.id, "title", e.target.value)}
              className="border rounded-lg p-2 w-full"
            />
            <input
              type="text"
              placeholder="Category"
              value={sub.category}
              onChange={(e) => handleSubChange(sub.id, "category", e.target.value)}
              className="border rounded-lg p-2 w-full"
            />
            <input
              type="number"
              placeholder="Amount"
              value={sub.amount}
              onChange={(e) => handleSubChange(sub.id, "amount", e.target.value)}
              className="border rounded-lg p-2 w-full"
            />
            <input
              type="text"
              placeholder="Notes"
              value={sub.notes}
              onChange={(e) => handleSubChange(sub.id, "notes", e.target.value)}
              className="border rounded-lg p-2 w-full"
            />
            <button
              type="button"
              onClick={() => handleRemoveSubExpense(sub.id)}
              className="text-red-500 hover:text-red-600 text-sm"
            >
              ✕
            </button>
          </div>
        ))}

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleAddSubExpense}
            className="text-blue-600 font-medium hover:underline"
          >
            + Add Another Expense
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add All Expenses
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExpenseForm;
