import ChartsDashboard from "../components/ChartsDashboard";
import DayList from "../components/DayList";
import SummaryCards from "../components/SummaryCards";
import ExportPanel from "../components/ExportPanel";
import Tabs from "../components/Tabs";
import ReportsPanel from "../components/ReportsPanel";

const Dashboard = () => {
  const tabs = [
    {
      id: "overview",
      label: "Overview",
      content: (
        <>
          <SummaryCards />
          <ChartsDashboard />
        </>
      ),
    },
    {
      id: "reports",
      label: "Reports",
      content: <ReportsPanel />,
    },
    {
      id: "daily",
      label: "Daily Logs",
      content: (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Day-wise Expense Management
          </h2>
          <DayList />
        </div>
      ),
    },
    {
      id: "export",
      label: "Export Data",
      content: <ExportPanel />,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 tracking-tight">
        Expense Tracker Dashboard
      </h1>
      <Tabs tabs={tabs} />
    </div>
  );
};

export default Dashboard;
