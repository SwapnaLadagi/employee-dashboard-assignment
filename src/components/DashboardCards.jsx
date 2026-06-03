function DashboardCards({ employees }) {
  const totalEmployees = employees.length;

  const activeEmployees = employees.filter((emp) => emp.isActive).length;

  const departments = [...new Set(employees.map((emp) => emp.department))]
    .length;

  const averageSalary = Math.round(
    employees.reduce((acc, emp) => acc + emp.salary, 0) / employees.length,
  );

  return (
    <div className="cards-container">
      <div className="card">
        <p>Total Employees</p>
        <h2>{totalEmployees}</h2>
      </div>

      <div className="card">
        <p>Active Employees</p>
        <h2>{activeEmployees}</h2>
      </div>

      <div className="card">
        <p>Departments</p>
        <h2>{departments}</h2>
      </div>

      <div className="card">
        <p>Average Salary</p>
        <h2>${averageSalary}</h2>
      </div>
    </div>
  );
}

export default DashboardCards;
