import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from "recharts";
import { useExpenses } from "../context/ExpenseContext";
import { format, parseISO } from "date-fns";

const COLORS = ["#3b82f6", "#f97316", "#22c55e", "#eab308", "#a855f7", "#ef4444"];

const ChartsDashboard = () => {
  const { filteredExpenses } = useExpenses();

  if (filteredExpenses.length === 0) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-md text-center text-gray-500">
        No expenses available for selected filters.
      </div>
    );
  }

  // 🥧 Pie Chart - Spending by Category
  const byCategory = Object.values(
    filteredExpenses.reduce((acc, exp) => {
      if (!acc[exp.category]) acc[exp.category] = { category: exp.category, amount: 0 };
      acc[exp.category].amount += exp.amount;
      return acc;
    }, {})
  );

  // 📊 Bar Chart - Total per Day
  const byDay = Object.values(
    filteredExpenses.reduce((acc, exp) => {
      const dayLabel = format(parseISO(exp.date), "MMM dd");
      if (!acc[dayLabel]) acc[dayLabel] = { date: dayLabel, total: 0 };
      acc[dayLabel].total += exp.amount;
      return acc;
    }, {})
  );

  // 📈 Line Chart - Trend Over Time
  const trendData = byDay.map((d) => ({ date: d.date, total: d.total }));

  // 📅 Compare Months Chart (Grouped Bar)
  const byMonth = Object.values(
    filteredExpenses.reduce((acc, exp) => {
      const month = format(parseISO(exp.date), "MMM yyyy");
      if (!acc[month]) acc[month] = { month, total: 0 };
      acc[month].total += exp.amount;
      return acc;
    }, {})
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
      {/* 🥧 Pie Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">
          Spending by Category
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={byCategory}
              dataKey="amount"
              nameKey="category"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {byCategory.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(val) => `Rs. ${val}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* 📊 Bar Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">
          Spending per Day
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={byDay}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip formatter={(val) => `Rs. ${val}`} />
            <Bar dataKey="total" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 📈 Line Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-md lg:col-span-2">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">
          Expense Trend Over Time
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip formatter={(val) => `Rs. ${val}`} />
            <Legend />
            <Line
              type="monotone"
              dataKey="total"
              stroke="#f97316"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 📅 Compare Months Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-md lg:col-span-2">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">
          Compare Monthly Totals
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={byMonth}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(val) => `Rs. ${val}`} />
            <Bar dataKey="total" fill="#10b981" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartsDashboard;
