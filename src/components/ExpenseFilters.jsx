import { useState, useMemo } from "react";
import { useExpenses } from "../context/ExpenseContext";
import { format, startOfWeek, startOfMonth, endOfWeek, endOfMonth, isWithinInterval, parseISO } from "date-fns";

const ExpenseFilters = ({ onFilter }) => {
  const { expenses } = useExpenses();
  const [rangeType, setRangeType] = useState("all");
  const [customRange, setCustomRange] = useState({ from: "", to: "" });
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => {
    const cats = new Set(expenses.map((e) => e.category));
    return ["all", ...cats];
  }, [expenses]);

  const handleFilter = () => {
    let filtered = expenses;

    // Date filtering
    const now = new Date();
    if (rangeType === "today") {
      filtered = filtered.filter(
        (e) => format(parseISO(e.date), "yyyy-MM-dd") === format(now, "yyyy-MM-dd")
      );
    } else if (rangeType === "week") {
      filtered = filtered.filter((e) =>
        isWithinInterval(parseISO(e.date), {
          start: startOfWeek(now),
          end: endOfWeek(now),
        })
      );
    } else if (rangeType === "month") {
      filtered = filtered.filter((e) =>
        isWithinInterval(parseISO(e.date), {
          start: startOfMonth(now),
          end: endOfMonth(now),
        })
      );
    } else if (rangeType === "custom" && customRange.from && customRange.to) {
      filtered = filtered.filter((e) =>
        isWithinInterval(parseISO(e.date), {
          start: new Date(customRange.from),
          end: new Date(customRange.to),
        })
      );
    }

    // Category filtering
    if (category !== "all") {
      filtered = filtered.filter((e) => e.category === category);
    }

    onFilter(filtered);
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-6 mt-8 max-w-2xl w-full">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
        Filter Expenses
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Date Range Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Range
          </label>
          <select
            value={rangeType}
            onChange={(e) => setRangeType(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <option value="all">All</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="custom">Custom</option>
          </select>
        </div>

        {/* Custom Range */}
        {rangeType === "custom" && (
          <div className="flex flex-col space-y-2 md:col-span-1">
            <input
              type="date"
              value={customRange.from}
              onChange={(e) =>
                setCustomRange((prev) => ({ ...prev, from: e.target.value }))
              }
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <input
              type="date"
              value={customRange.to}
              onChange={(e) =>
                setCustomRange((prev) => ({ ...prev, to: e.target.value }))
              }
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        )}

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Apply Filter */}
      <div className="text-center mt-5">
        <button
          onClick={handleFilter}
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg font-semibold transition duration-200"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default ExpenseFilters;
