import { createContext, useContext, useEffect, useState } from "react";

const ExpenseContext = createContext();
export const useExpenses = () => useContext(ExpenseContext);

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);

  // Filters
  const [filterCategory, setFilterCategory] = useState("");
  const [filterMonth, setFilterMonth] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [customDateRange, setCustomDateRange] = useState({ start: "", end: "" });

  // Load saved data
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("expenses")) || [];
    setExpenses(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // CRUD
  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, { id: Date.now(), ...expense }]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  const clearAllData = () => {
    if (window.confirm("Are you sure you want to delete all data?")) {
      setExpenses([]);
      localStorage.removeItem("expenses");
    }
  };

  // Filters logic
  const filteredExpenses = expenses.filter((exp) => {
    const matchesCategory = filterCategory ? exp.category === filterCategory : true;
    const matchesSearch = searchTerm
      ? exp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exp.notes.toLowerCase().includes(searchTerm.toLowerCase())
      : true;
    const matchesMonth = filterMonth
      ? exp.date.startsWith(filterMonth)
      : true;
    const matchesRange =
      customDateRange.start && customDateRange.end
        ? exp.date >= customDateRange.start && exp.date <= customDateRange.end
        : true;

    return matchesCategory && matchesSearch && matchesMonth && matchesRange;
  });

  const clearFilters = () => {
    setFilterCategory("");
    setFilterMonth("");
    setSearchTerm("");
    setCustomDateRange({ start: "", end: "" });
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
        deleteExpense,
        clearAllData,
        filterCategory,
        setFilterCategory,
        filterMonth,
        setFilterMonth,
        searchTerm,
        setSearchTerm,
        customDateRange,
        setCustomDateRange,
        clearFilters,
        filteredExpenses,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};
