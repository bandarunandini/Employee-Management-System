import { useState, useEffect } from "react";

export default function EmployeeForm({ initialData, onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    salary: ""
  });

  // ✅ Load initial data safely
  useEffect(() => {
    if (initialData) {
      setForm({
        ...initialData,
        salary: initialData.salary?.toString()
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: name === "salary" ? value : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...form,
      salary: Number(form.salary)   // ⭐ FIX HERE
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        className="border p-2 w-full"
      />

      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        className="border p-2 w-full"
      />

      <input
        name="role"
        value={form.role}
        onChange={handleChange}
        placeholder="Role"
        className="border p-2 w-full"
      />

      <input
        type="number"
        step="0.01"
        name="salary"
        value={form.salary}
        onChange={handleChange}
        placeholder="Salary"
        className="border p-2 w-full"
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Save
      </button>
    </form>
  );
}
