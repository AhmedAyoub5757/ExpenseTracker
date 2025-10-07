import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { format, parseISO } from "date-fns";

const ExpenseBarChart = ({ data }) => {
  const monthlyData = data.reduce((acc, exp) => {
    if (!exp.date) return acc;
    const month = format(parseISO(exp.date), "MMM yyyy");
    acc[month] = (acc[month] || 0) + exp.amount;
    return acc;
  }, {});

  const chartData = Object.entries(monthlyData).map(([month, total]) => ({
    month,
    total,
  }));

  if (chartData.length === 0)
    return <p className="text-gray-500 text-center mt-10">No data available</p>;

  return (
    <div className="w-full h-[260px]">
      <h3 className="text-lg font-semibold text-center text-gray-700 mb-3">
        Monthly Spending
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" fill="#2563eb" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseBarChart;
