import { useExpenses } from "../context/ExpenseContext";
import ExpensePieChart from "../components/Charts/ExpensePieChart";
import ExpenseBarChart from "../components/Charts/ExpenseBarChart";
// import ExpenseLineChart from "../components/Charts/ExpenseLineChart";

const Dashboard = () => {
  const { expenses } = useExpenses();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-blue-700 mb-8 text-center">
        Expense Insights
      </h1>

      <div className="flex flex-wrap justify-center gap-6">
        <ExpensePieChart data={expenses} />
        <ExpenseBarChart data={expenses} />
        <ExpenseLineChart data={expenses} />
      </div>
    </div>
  );
};

export default Dashboard;
