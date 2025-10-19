import { useExpenses } from "../context/ExpenseContext";
import { format, parseISO } from "date-fns";

const ReportsPanel = () => {
  const { filteredExpenses } = useExpenses();

  if (filteredExpenses.length === 0) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-md text-center text-gray-500">
        No expenses found for selected filters.
      </div>
    );
  }

  // Group expenses by category
  const byCategory = filteredExpenses.reduce((acc, exp) => {
    if (!acc[exp.category]) acc[exp.category] = { total: 0, count: 0 };
    acc[exp.category].total += exp.amount;
    acc[exp.category].count += 1;
    return acc;
  }, {});

  // Group expenses by date
  const byDate = filteredExpenses.reduce((acc, exp) => {
    if (!acc[exp.date]) acc[exp.date] = 0;
    acc[exp.date] += exp.amount;
    return acc;
  }, {});

  // 🧮 Totals & stats
  const totalSpent = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const totalDays = Object.keys(byDate).length;
  const avgPerDay = totalSpent / totalDays;

  // 💸 Top spending day
  const topDay = Object.entries(byDate).reduce(
    (max, [date, total]) =>
      total > max.total ? { date, total } : max,
    { date: null, total: 0 }
  );

  // 📊 Category averages
  const categoryAverages = Object.entries(byCategory).map(([cat, data]) => ({
    category: cat,
    avg: data.total / data.count,
    total: data.total,
  }));

  // 🗓️ Monthly comparison
  const byMonth = filteredExpenses.reduce((acc, exp) => {
    const month = format(parseISO(exp.date), "MMM yyyy");
    if (!acc[month]) acc[month] = 0;
    acc[month] += exp.amount;
    return acc;
  }, {});

  const monthComparison = Object.entries(byMonth).map(([month, total]) => ({
    month,
    total,
  }));

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <h4 className="text-gray-500 text-sm">Total Spent</h4>
          <p className="text-2xl font-semibold text-primary">Rs. {totalSpent.toFixed(2)}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <h4 className="text-gray-500 text-sm">Days Tracked</h4>
          <p className="text-2xl font-semibold text-secondary">{totalDays}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <h4 className="text-gray-500 text-sm">Avg Per Day</h4>
          <p className="text-2xl font-semibold text-green-600">
            Rs. {avgPerDay.toFixed(2)}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <h4 className="text-gray-500 text-sm">Top Spending Day</h4>
          <p className="text-base font-medium">
            {topDay.date ? format(parseISO(topDay.date), "dd MMM yyyy") : "-"}
          </p>
          <p className="text-lg font-semibold text-red-500">
            Rs. {topDay.total.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Category-Wise Breakdown */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">
          Category-Wise Breakdown
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full border-t border-gray-100">
            <thead>
              <tr className="text-left text-gray-500 border-b text-sm">
                <th className="py-2">Category</th>
                <th className="py-2">Average</th>
                <th className="py-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {categoryAverages.map((row) => (
                <tr
                  key={row.category}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="py-2 font-medium">{row.category}</td>
                  <td className="py-2">Rs. {row.avg.toFixed(2)}</td>
                  <td className="py-2 text-primary font-semibold">
                    Rs. {row.total.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Monthly Comparison */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">
          Month-to-Month Comparison
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full border-t border-gray-100">
            <thead>
              <tr className="text-left text-gray-500 border-b text-sm">
                <th className="py-2">Month</th>
                <th className="py-2">Total Spent</th>
              </tr>
            </thead>
            <tbody>
              {monthComparison.map((row) => (
                <tr
                  key={row.month}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="py-2 font-medium">{row.month}</td>
                  <td className="py-2 text-secondary font-semibold">
                    Rs. {row.total.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReportsPanel;
