import { useState } from "react";
import "./AddEmployee.css";
import api from "../services/api";

export default function AddEmployee() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    salary: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/employees", {
        ...form,
        salary: Number(form.salary)
      });

      alert("Employee Added Successfully");

      // CLEAR INPUTS
      setForm({
        name: "",
        email: "",
        role: "",
        salary: ""
      });

    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: 20 }}>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <input
        name="role"
        placeholder="Role"
        value={form.role}
        onChange={handleChange}
      />

      <input
        name="salary"
        placeholder="Salary"
        value={form.salary}
        onChange={handleChange}
      />

      <button>Add</button>
    </form>
  );
}
