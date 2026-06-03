import Header from "../components/Header";
import DashboardCards from "../components/DashboardCards";
import EmployeeGrid from "../components/EmployeeGrid";

import employeeData from "../data/employees.json";

function Dashboard() {
  return (
    <>
      <Header />

      <DashboardCards employees={employeeData.employees} />

      <EmployeeGrid employees={employeeData.employees} />
    </>
  );
}

export default Dashboard;
