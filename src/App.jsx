import ExpenseForm from "./components/ExpenseForm";
import FilterPanel from "./components/FilterPanel";
import SummaryCards from "./components/SummaryCards";
import ExpenseList from "./components/ExpenseList";
import { useExpenses } from "./context/ExpenseContext";

function App() {
  const { filteredExpenses } = useExpenses();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-8 text-center">
        💸 Expense Tracker Dashboard
      </h1>

      {/* Top section: Form + Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Expense Form */}
        <ExpenseForm />

        {/* Right: Filters */}
        <FilterPanel />
      </div>

      {/* Middle: Summary + Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <SummaryCards />
      </div>

      {/* Bottom: Expense Table */}
      <div className="mt-10">
        <ExpenseList expenses={filteredExpenses} />
      </div>
    </div>
  );
}

export default App;
