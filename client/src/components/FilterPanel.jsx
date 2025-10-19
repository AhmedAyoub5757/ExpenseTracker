import { useExpenses } from "../context/ExpenseContext";

const FilterPanel = () => {
  const {
    categoryFilter,
    setCategoryFilter,
    searchQuery,
    setSearchQuery,
    dateRange,
    setDateRange,
  } = useExpenses();

  const handleClear = () => {
    setCategoryFilter("");
    setSearchQuery("");
    setDateRange({ start: "", end: "" });
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow-md mb-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Filters</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="">All Categories</option>
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Entertainment</option>
          <option>Other</option>
        </select>

        <div className="flex gap-2 items-center">
          <label className="text-sm text-gray-600">From</label>
          <input
            type="date"
            value={dateRange.start}
            onChange={(e) =>
              setDateRange((prev) => ({ ...prev, start: e.target.value }))
            }
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none w-full"
          />
        </div>

        <div className="flex gap-2 items-center">
          <label className="text-sm text-gray-600">To</label>
          <input
            type="date"
            value={dateRange.end}
            onChange={(e) =>
              setDateRange((prev) => ({ ...prev, end: e.target.value }))
            }
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none w-full"
          />
        </div>
      </div>

      <div className="flex justify-end mt-4">
        <button
          onClick={handleClear}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;
