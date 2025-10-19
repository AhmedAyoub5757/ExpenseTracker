import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const ExpenseContext = createContext();
const API = "http://localhost:5000/api/expenses";

export const ExpenseProvider = ({ children }) => {
  const [days, setDays] = useState([]);

  // 🔹 Fetch all days
  const fetchDays = async () => {
    try {
      const res = await axios.get(API);
      setDays(res.data);
    } catch (err) {
      console.error("❌ Error fetching days:", err);
    }
  };

  useEffect(() => {
    fetchDays();
  }, []);

  // 🔹 Add a new day
  const addDay = async (dayTitle, date, _customId, expenses = []) => {
    try {
      const newDay = { dayTitle, date, expenses };
      const res = await axios.post(API, newDay);
      setDays((prev) => [...prev, res.data]);
    } catch (err) {
      console.error("❌ Error adding day:", err);
    }
  };

  // 🔹 Add expense to an existing day
  const addExpense = async (dayId, expense) => {
    try {
      const res = await axios.post(`${API}/${dayId}/expenses`, expense);
      setDays((prev) =>
        prev.map((d) =>
          d._id === dayId ? { ...d, expenses: [...d.expenses, res.data] } : d
        )
      );
    } catch (err) {
      console.error("❌ Error adding expense:", err);
    }
  };

  // 🔹 Update an expense
  // const updateExpense = async (dayId, expenseId, updatedExpense) => {
  //   try {
  //     const res = await axios.put(
  //       `${API}/${dayId}/expenses/${expenseId}`,
  //       updatedExpense
  //     );
  //     setDays((prev) =>
  //       prev.map((d) =>
  //         d._id === dayId
  //           ? {
  //               ...d,
  //               expenses: d.expenses.map((exp) =>
  //                 exp._id === expenseId ? res.data : exp
  //               ),
  //             }
  //           : d
  //       )
  //     );
  //   } catch (err) {
  //     console.error("❌ Error updating expense:", err);
  //   }
  // };
// 🔹 Update an expense
const updateExpense = async (dayId, expenseId, updatedExpense) => {
  try {
    const res = await axios.put(`${API}/${dayId}/expenses/${expenseId}`, updatedExpense);
    const updatedDay = res.data;

    // ✅ Update local state properly
    setDays((prevDays) =>
      prevDays.map((day) =>
        day._id === updatedDay._id ? updatedDay : day
      )
    );
  } catch (err) {
    console.error("❌ Error updating expense:", err);
  }
};



  // 🔹 Delete an expense
  const deleteExpense = async (dayId, expenseId) => {
    try {
      await axios.delete(`${API}/${dayId}/expenses/${expenseId}`);
      setDays((prev) =>
        prev.map((d) =>
          d._id === dayId
            ? {
                ...d,
                expenses: d.expenses.filter((exp) => exp._id !== expenseId),
              }
            : d
        )
      );
    } catch (err) {
      console.error("❌ Error deleting expense:", err);
    }
  };

  // 🔹 Delete a full day
  const deleteDay = async (dayId) => {
    try {
      await axios.delete(`${API}/${dayId}`);
      setDays((prev) => prev.filter((d) => d._id !== dayId));
    } catch (err) {
      console.error("❌ Error deleting day:", err);
    }
  };

  // 🔹 Filters
  const [categoryFilter, setCategoryFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });

  // 🔹 All expenses flat
  const allExpenses = days.flatMap((day) =>
    day.expenses.map((exp) => ({
      ...exp,
      dayTitle: day.dayTitle,
      date: day.date,
    }))
  );

  const filteredExpenses = allExpenses.filter((exp) => {
    const matchCategory =
      !categoryFilter ||
      exp.category?.toLowerCase() === categoryFilter.toLowerCase();

    const matchSearch =
      !searchQuery ||
      exp.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.notes?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchDate =
      (!dateRange.start || new Date(exp.date) >= new Date(dateRange.start)) &&
      (!dateRange.end || new Date(exp.date) <= new Date(dateRange.end));

    return matchCategory && matchSearch && matchDate;
  });

  const contextValue = {
    days,
    fetchDays,
    addDay,
    addExpense,
    updateExpense,
    deleteExpense,
    deleteDay,
    categoryFilter,
    setCategoryFilter,
    searchQuery,
    setSearchQuery,
    dateRange,
    setDateRange,
    allExpenses,
    filteredExpenses,
  };

  return (
    <ExpenseContext.Provider value={contextValue}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => useContext(ExpenseContext);
