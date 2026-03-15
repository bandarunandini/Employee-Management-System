import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import EmployeeForm from "../components/EmployeeForm";

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  // ✅ Load employee data
  useEffect(() => {
    api.get("/employees")
      .then(res => {
        const emp = res.data.find(e => e.id === Number(id));
        setData(emp);
      })
      .catch(err => {
        console.error(err);
        alert("Failed to load employee");
      });
  }, [id]);

  // ✅ FIXED SUBMIT
  const handleSubmit = async (form) => {
    try {
      await api.put(`/employees/${id}`, {
        ...form,
        salary: Number(form.salary) // ⭐ IMPORTANT
      });

      alert("Employee Updated Successfully");
      navigate("/employees");

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.error || "Update failed");
    }
  };

  if (!data) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Edit Employee</h2>
      <EmployeeForm initialData={data} onSubmit={handleSubmit} />
    </div>
  );
}
