import sql from "mssql";
import { getPool } from "../config/db.js";

// GET ALL EMPLOYEES
export const getEmployees = async (req, res) => {
  try {
    const pool = await getPool();   // ✅ FIXED

    const result = await pool.request()
      .query("SELECT * FROM Employees7");

    res.json(result.recordset);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};


// ADD EMPLOYEE
export const addEmployee = async (req, res) => {
  try {

    const { name, email, role, salary } = req.body;

    if (!name || !email || !role || !salary) {
      return res.status(400).json({ error: "All fields required" });
    }

    const pool = await getPool();   // ✅ FIXED

    await pool.request()
      .input("name", sql.VarChar(100), name)
      .input("email", sql.VarChar(100), email)
      .input("role", sql.VarChar(50), role)
      .input("salary", sql.Decimal(10,2), Number(salary))
      .query(`
        INSERT INTO Employees7 (name,email,role,salary)
        VALUES (@name,@email,@role,@salary)
      `);

    res.status(201).json({ message: "Employee Added Successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};


// UPDATE EMPLOYEE
export const updateEmployee = async (req, res) => {
  try {

    const { id } = req.params;
    const { name, email, role, salary } = req.body;

    const pool = await getPool();   // ✅ FIXED

    await pool.request()
      .input("id", sql.Int, id)
      .input("name", sql.VarChar(100), name)
      .input("email", sql.VarChar(100), email)
      .input("role", sql.VarChar(50), role)
      .input("salary", sql.Decimal(10,2), Number(salary))
      .query(`
        UPDATE Employees7
        SET name=@name,
            email=@email,
            role=@role,
            salary=@salary
        WHERE id=@id
      `);

    res.json({ message: "Employee Updated Successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};


// DELETE EMPLOYEE
export const deleteEmployee = async (req, res) => {
  try {

    const pool = await getPool();   // ✅ FIXED

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .query("DELETE FROM Employees7 WHERE id=@id");

    res.json({ message: "Employee Deleted Successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};