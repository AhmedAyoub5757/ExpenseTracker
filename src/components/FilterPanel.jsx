import { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import DateRangePicker from "./DateRangePicker";

const FilterPanel = () => {
  const {
    filterCategory,
    setFilterCategory,
    filterMonth,
    setFilterMonth,
    searchTerm,
    setSearchTerm,
    clearFilters,
    clearAllData,
    setCustomDateRange,
  } = useExpenses();

  const [range, setRange] = useState({ start: "", end: "" });

  const categories = [
    "Food",
    "Transport",
    "Shopping",
    "Bills",
    "Entertainment",
    "Health",
    "Education",
    "Other",
  ];

  const handleRangeChange = (start, end) => {
    setRange({ start, end });
    setCustomDateRange({ start, end });
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-6">
      <h2 className="text-2xl font-semibold mb-4 text-blue-600">
        Filters & Actions
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Search */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Search</label>
          <input
            type="text"
            placeholder="Search by title or notes"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Category</label>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Month Filter */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Month</label>
          <input
            type="month"
            value={filterMonth}
            onChange={(e) => setFilterMonth(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Custom Date Range */}
        <DateRangePicker onChange={handleRangeChange} range={range} />
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-3 justify-end mt-5">
        <button
          onClick={clearFilters}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg transition-all"
        >
          Clear Filters
        </button>
        <button
          onClick={clearAllData}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all"
        >
          Clear All Data
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;
