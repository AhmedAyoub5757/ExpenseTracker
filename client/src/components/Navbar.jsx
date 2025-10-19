import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const { pathname } = useLocation();

  return (
    <nav className="bg-white shadow-md mb-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3">
        <Link to="/" className="text-xl font-bold text-primary">
          💰 Expense Tracker
        </Link>

        <div className="flex gap-4">
          <Link
            to="/"
            className={`font-medium hover:text-primary transition ${
              pathname === "/" ? "text-primary" : "text-gray-600"
            }`}
          >
            Home
          </Link>

          <Link
            to="/dashboard"
            className={`font-medium hover:text-primary transition ${
              pathname === "/dashboard" ? "text-primary" : "text-gray-600"
            }`}
          >
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
