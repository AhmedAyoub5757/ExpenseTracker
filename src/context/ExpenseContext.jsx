import { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [days, setDays] = useState(() => {
    const saved = localStorage.getItem("expenseDays");
    return saved ? JSON.parse(saved) : [];
  });

  // ---- LocalStorage Sync ----
  useEffect(() => {
    localStorage.setItem("expenseDays", JSON.stringify(days));
  }, [days]);

  // ---- Add Day ----
  const addDay = (dayTitle, date, customId) => {
    setDays((prev) => {
      const exists = prev.find((d) => d.dayTitle === dayTitle && d.date === date);
      if (exists) return prev; // skip duplicate
      const newDay = {
        id: customId || uuidv4(),
        dayTitle,
        date,
        expenses: [],
      };
      return [...prev, newDay];
    });
  };

  // ---- Add Expense to a Specific Day ----
  const addExpenseToDay = (dayId, expense) => {
    setDays((prev) =>
      prev.map((day) =>
        day.id === dayId
          ? {
              ...day,
              expenses: [
                ...day.expenses,
                { id: uuidv4(), ...expense, amount: Number(expense.amount) },
              ],
            }
          : day
      )
    );
  };

  const deleteExpense = (dayId, expenseId) => {
    setDays((prev) =>
      prev.map((day) =>
        day.id === dayId
          ? { ...day, expenses: day.expenses.filter((exp) => exp.id !== expenseId) }
          : day
      )
    );
  };

  const deleteDay = (dayId) => {
    setDays((prev) => prev.filter((day) => day.id !== dayId));
  };

  // ---- Filters ----
  const [categoryFilter, setCategoryFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });

  // ---- Flatten all expenses for dashboard ----
  const allExpenses = days.flatMap((day) =>
    day.expenses.map((exp) => ({
      ...exp,
      dayTitle: day.dayTitle,
      date: day.date,
    }))
  );

  const filteredExpenses = allExpenses.filter((exp) => {
    const matchCategory =
      !categoryFilter || exp.category.toLowerCase() === categoryFilter.toLowerCase();

    const matchSearch =
      !searchQuery ||
      exp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.notes?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchDate =
      (!dateRange.start || new Date(exp.date) >= new Date(dateRange.start)) &&
      (!dateRange.end || new Date(exp.date) <= new Date(dateRange.end));

    return matchCategory && matchSearch && matchDate;
  });

  const contextValue = {
    days,
    addDay,
    addExpenseToDay,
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
