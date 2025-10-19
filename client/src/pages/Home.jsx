import ExpenseForm from "../components/ExpenseForm";

const Home = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Add New Expenses
      </h1>
      <ExpenseForm />
      <p className="text-gray-500 text-center mt-8">
        View detailed analytics in the <span className="font-semibold text-primary">Dashboard</span>.
      </p>
    </div>
  );
};

export default Home;
