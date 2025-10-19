import { useExpenses } from "../context/ExpenseContext";

const InsightsPanel = () => {
  const { filteredExpenses } = useExpenses();

  if (filteredExpenses.length === 0) return null;

  const total = filteredExpenses.reduce((s, e) => s + e.amount, 0);
  const byCategory = filteredExpenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});
  const avgCategory = (
    total / Object.keys(byCategory).length
  ).toFixed(2);

  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];
  const byDate = filteredExpenses.reduce((acc, e) => {
    acc[e.date] = (acc[e.date] || 0) + e.amount;
    return acc;
  }, {});
  const topDay = Object.entries(byDate).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
      <h2 className="text-lg font-semibold mb-4 text-gray-700">Insights</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-700">
        <div className="bg-blue-50 p-4 rounded-xl">
          <h3 className="font-medium">Top Category</h3>
          <p className="text-xl font-bold text-blue-700">
            {topCategory?.[0]} (Rs. {topCategory?.[1].toLocaleString()})
          </p>
        </div>

        <div className="bg-orange-50 p-4 rounded-xl">
          <h3 className="font-medium">Top Spending Day</h3>
          <p className="text-xl font-bold text-orange-700">
            {topDay?.[0]} (Rs. {topDay?.[1].toLocaleString()})
          </p>
        </div>

        <div className="bg-green-50 p-4 rounded-xl">
          <h3 className="font-medium">Avg per Category</h3>
          <p className="text-xl font-bold text-green-700">Rs. {avgCategory}</p>
        </div>
      </div>
    </div>
  );
};

export default InsightsPanel;
