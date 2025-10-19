import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useExpenses } from "../context/ExpenseContext";

const ExportPanel = () => {
  const { filteredExpenses } = useExpenses();

  const handleExport = (type) => {
    if (filteredExpenses.length === 0) return alert("No data to export!");

    const ws = XLSX.utils.json_to_sheet(filteredExpenses);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Expenses");

    if (type === "excel") {
      const buf = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      saveAs(new Blob([buf], { type: "application/octet-stream" }), "expenses.xlsx");
    } else {
      XLSX.writeFile(wb, "expenses.csv");
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mb-6 flex flex-wrap justify-between items-center">
      <h2 className="text-lg font-semibold text-gray-700 mb-2">Export & Reports</h2>
      <div className="flex gap-3">
        <button
          onClick={() => handleExport("excel")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Export Excel
        </button>
        <button
          onClick={() => handleExport("csv")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Export CSV
        </button>
      </div>
    </div>
  );
};

export default ExportPanel;
