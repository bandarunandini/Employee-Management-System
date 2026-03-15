import { useEffect, useState } from "react";
import api from "../services/api";
import "./Dashboard.css";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    api.get("/employees").then(res => setEmployees(res.data));
  }, []);

  const totalSalary = employees.reduce(
    (sum, e) => sum + Number(e.salary),
    0
  );

  return (
    <div className="page">
      <h1>Dashboard</h1>

      <div className="cards">
        <div className="card">
          <h3>Total Employees</h3>
          <p>{employees.length}</p>
        </div>

        <div className="card">
          <h3>Total Salary</h3>
          <p>₹ {totalSalary.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}
