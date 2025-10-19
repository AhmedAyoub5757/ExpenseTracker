import { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";

const DayForm = () => {
  const { addDay } = useExpenses();
  const [dayTitle, setDayTitle] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date) return alert("Please select a date");
    addDay(dayTitle || `Day ${new Date(date).getDate()}`, date);
    setDayTitle("");
    setDate("");
  };

  return (
    <div className="bg-white p-6 shadow-md rounded-2xl mb-6">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">
        Add a New Day
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-4 items-end"
      >
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Day Title
          </label>
          <input
            type="text"
            value={dayTitle}
            onChange={(e) => setDayTitle(e.target.value)}
            placeholder="e.g. Day 1 or Monday"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold transition"
        >
          Add Day
        </button>
      </form>
    </div>
  );
};

export default DayForm;
