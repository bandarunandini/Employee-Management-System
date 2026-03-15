const express = require("express");
const sql = require("mssql");
const bcrypt = require("bcryptjs");
const cors = require("cors");
const dbConfig = require('../DB');


const app = express();
app.use(express.json());
app.use(cors());
console.log('datagetting or not')
// LOGIN API
app.post("/Login", async (req, res) => {
    const { UserName, Password } = req.body;

    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input("UserName", sql.VarChar, UserName)
            .query(`
                SELECT * FROM Mast_User_details 
                WHERE UserName = @UserName
            `);

        if (result.recordset.length === 0) {
            return res.json({ success: false, message: "User not found" });
        }

        const user = result.recordset[0];

        const match = await compare(UserName, user.UserName);

        if (!match) {
            return res.json({ success: false, message: "Invalid UserName" });
        }
        console.log('datagetting or not')

        return res.json({
            success: true,
            message: "Login Successful",
            Txn_id: user.Txn_id
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ success: false, message: "Server Error" });
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));