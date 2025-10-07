const DateRangePicker = ({ onChange, range }) => {
  return (
    <div>
      <label className="block text-gray-700 font-medium mb-1">
        Custom Date Range
      </label>
      <div className="flex items-center gap-2">
        <input
          type="date"
          value={range.start}
          onChange={(e) => onChange(e.target.value, range.end)}
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <span className="text-gray-600 font-medium">to</span>
        <input
          type="date"
          value={range.end}
          onChange={(e) => onChange(range.start, e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>
    </div>
  );
};

export default DateRangePicker;
