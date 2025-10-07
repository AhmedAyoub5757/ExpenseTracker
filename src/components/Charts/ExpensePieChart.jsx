import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#2563eb",
  "#f97316",
  "#10b981",
  "#ef4444",
  "#8b5cf6",
  "#14b8a6",
  "#facc15",
];

const ExpensePieChart = ({ data }) => {
  const categoryData = Object.entries(
    data.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {})
  ).map(([category, amount]) => ({ category, amount }));

  if (categoryData.length === 0)
    return <p className="text-gray-500 text-center mt-10">No data available</p>;

  return (
    <div className="w-full h-[260px]">
      <h3 className="text-lg font-semibold text-center text-gray-700 mb-3">
        Category-wise Spending
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={categoryData}
            dataKey="amount"
            nameKey="category"
            cx="50%"
            cy="50%"
            outerRadius={70}
            label
          >
            {categoryData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpensePieChart;
