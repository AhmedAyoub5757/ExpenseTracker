import { useExpenses } from "../context/ExpenseContext";

const SummaryCards = () => {
  const { filteredExpenses, allExpenses } = useExpenses();

  const totalSpent = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const totalDays = new Set(filteredExpenses.map((e) => e.date)).size;
  const averagePerDay = totalDays ? (totalSpent / totalDays).toFixed(2) : 0;
  const totalCount = filteredExpenses.length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-blue-600 text-white p-5 rounded-2xl shadow-md text-center">
        <h3 className="text-sm uppercase opacity-80">Total Spent</h3>
        <p className="text-2xl font-bold mt-1">Rs. {totalSpent.toLocaleString()}</p>
      </div>

      <div className="bg-green-600 text-white p-5 rounded-2xl shadow-md text-center">
        <h3 className="text-sm uppercase opacity-80">Total Expenses</h3>
        <p className="text-2xl font-bold mt-1">{totalCount}</p>
      </div>

      <div className="bg-indigo-600 text-white p-5 rounded-2xl shadow-md text-center">
        <h3 className="text-sm uppercase opacity-80">Days Tracked</h3>
        <p className="text-2xl font-bold mt-1">{totalDays}</p>
      </div>

      <div className="bg-orange-500 text-white p-5 rounded-2xl shadow-md text-center">
        <h3 className="text-sm uppercase opacity-80">Avg/Day</h3>
        <p className="text-2xl font-bold mt-1">Rs. {averagePerDay}</p>
      </div>
    </div>
  );
};

export default SummaryCards;
