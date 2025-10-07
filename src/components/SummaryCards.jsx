import { useExpenses } from "../context/ExpenseContext";
import ExpensePieChart from "./Charts/ExpensePieChart";
import ExpenseBarChart from "./Charts/ExpenseBarChart";

const SummaryCards = () => {
  const { filteredExpenses } = useExpenses();

  const totalSpent = filteredExpenses.reduce(
    (sum, exp) => sum + exp.amount,
    0
  );

  return (
    <>
      {/* Total Spent */}
      <div className="bg-white p-6 shadow-md rounded-2xl flex flex-col justify-center items-center">
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          Total Spent
        </h3>
        <p className="text-3xl font-bold text-blue-600">
          Rs. {totalSpent.toLocaleString()}
        </p>
      </div>

      {/* Pie Chart */}
      <div className="bg-white p-6 shadow-md rounded-2xl">
        <ExpensePieChart data={filteredExpenses} />
      </div>

      {/* Bar Chart */}
      <div className="bg-white p-6 shadow-md rounded-2xl">
        <ExpenseBarChart data={filteredExpenses} />
      </div>
    </>
  );
};

export default SummaryCards;
