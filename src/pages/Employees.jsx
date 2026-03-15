import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Employees.css";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/employees").then(res => setEmployees(res.data));
  }, []);

  const handleDelete = async (id) => {
    await api.delete(`/employees/${id}`);
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  return (
    <div className="page">
      <h1>Employees</h1>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.role}</td>
              <td>₹ {emp.salary}</td>
              <td>
                <button
                  className="edit"
                  onClick={() => navigate(`/edit/${emp.id}`)}
                >
                  Edit
                </button>

                <button
                  className="delete"
                  onClick={() => handleDelete(emp.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
