import { useExpenses } from "../context/ExpenseContext";
import { useState } from "react";

const DayList = () => {
  const { days, setDays, deleteExpense } = useExpenses(); // using setDays directly
  const [editing, setEditing] = useState(null); // { dayId, expenseId }
  const [editData, setEditData] = useState({
    title: "",
    category: "",
    amount: "",
    notes: "",
  });

  const handleEdit = (dayId, expense) => {
    setEditing({ dayId, expenseId: expense._id });
    setEditData({
      title: expense.title,
      category: expense.category,
      amount: expense.amount,
      notes: expense.notes,
    });
  };

  const handleSave = () => {
    if (!editing) return;

    // update locally
    const updatedDays = days.map((day) => {
      if (day._id !== editing.dayId) return day;
      return {
        ...day,
        expenses: day.expenses.map((exp) =>
          exp._id === editing.expenseId ? { ...exp, ...editData } : exp
        ),
      };
    });

    setDays(updatedDays);
    localStorage.setItem("days", JSON.stringify(updatedDays)); // optional persistence
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      {days.length === 0 ? (
        <p className="text-gray-500">No days added yet.</p>
      ) : (
        days.map((day) => (
          <div key={day._id} className="bg-white shadow-md rounded-xl p-5">
            <h3 className="font-semibold text-lg mb-2 text-primary">
              {day.dayTitle} — <span className="text-gray-600">{day.date}</span>
            </h3>

            {!day.expenses || day.expenses.length === 0 ? (
              <p className="text-sm text-gray-400">No expenses for this day.</p>
            ) : (
              <table className="w-full text-sm border-t">
                <thead>
                  <tr className="text-left bg-gray-50">
                    <th className="p-2">Title</th>
                    <th className="p-2">Category</th>
                    <th className="p-2">Amount</th>
                    <th className="p-2">Notes</th>
                    <th className="p-2 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {day.expenses.map((exp) => (
                    <tr key={exp._id} className="border-t">
                      {editing?.expenseId === exp._id &&
                      editing?.dayId === day._id ? (
                        <>
                          <td className="p-2">
                            <input
                              type="text"
                              value={editData.title}
                              onChange={(e) =>
                                setEditData({
                                  ...editData,
                                  title: e.target.value,
                                })
                              }
                              className="border rounded-lg p-1 w-full"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={editData.category}
                              onChange={(e) =>
                                setEditData({
                                  ...editData,
                                  category: e.target.value,
                                })
                              }
                              className="border rounded-lg p-1 w-full"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="number"
                              value={editData.amount}
                              onChange={(e) =>
                                setEditData({
                                  ...editData,
                                  amount: e.target.value,
                                })
                              }
                              className="border rounded-lg p-1 w-full"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={editData.notes}
                              onChange={(e) =>
                                setEditData({
                                  ...editData,
                                  notes: e.target.value,
                                })
                              }
                              className="border rounded-lg p-1 w-full"
                            />
                          </td>
                          <td className="p-2 text-center">
                            <button
                              onClick={handleSave}
                              className="text-green-600 font-medium hover:underline mr-2"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditing(null)}
                              className="text-gray-500 hover:underline"
                            >
                              Cancel
                            </button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="p-2">{exp.title}</td>
                          <td className="p-2">{exp.category}</td>
                          <td className="p-2 font-medium text-green-600">
                            Rs {Number(exp.amount).toLocaleString()}
                          </td>
                          <td className="p-2 text-gray-600">
                            {exp.notes || "-"}
                          </td>
                          <td className="p-2 text-center">
                            <button
                              onClick={() => handleEdit(day._id, exp)}
                              className="text-blue-600 hover:underline mr-2"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => deleteExpense(day._id, exp._id)}
                              className="text-red-600 hover:underline"
                            >
                              Delete
                            </button>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default DayList;
