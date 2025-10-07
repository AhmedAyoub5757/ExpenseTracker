import { useExpenses } from "../context/ExpenseContext";
import { format, parseISO } from "date-fns";

const ExpenseList = ({ expenses }) => {
  const { deleteExpense } = useExpenses();

  if (!expenses || expenses.length === 0) {
    return (
      <div className="bg-white p-6 shadow-md rounded-2xl text-center text-gray-500">
        No expenses found for the selected filters.
      </div>
    );
  }

  return (
    <div className="bg-white shadow-md rounded-2xl overflow-x-auto">
      <table className="min-w-full text-sm text-gray-700">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-4 py-3 text-left">Title</th>
            <th className="px-4 py-3 text-left">Amount (Rs)</th>
            <th className="px-4 py-3 text-left">Category</th>
            <th className="px-4 py-3 text-left">Date</th>
            <th className="px-4 py-3 text-left">Notes</th>
            <th className="px-4 py-3 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((exp, i) => (
            <tr
              key={exp.id}
              className={`${
                i % 2 === 0 ? "bg-gray-50" : "bg-white"
              } hover:bg-blue-50 transition`}
            >
              <td className="px-4 py-3 font-medium">{exp.title}</td>
              <td className="px-4 py-3">{exp.amount.toLocaleString()}</td>
              <td className="px-4 py-3">{exp.category}</td>
              <td className="px-4 py-3">
                {exp.date ? format(parseISO(exp.date), "dd MMM yyyy") : "-"}
              </td>
              <td className="px-4 py-3 text-gray-600">
                {exp.notes ? exp.notes : "-"}
              </td>
              <td className="px-4 py-3 text-center">
                <button
                  onClick={() => deleteExpense(exp.id)}
                  className="text-red-600 hover:text-red-800 font-semibold transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseList;
