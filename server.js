
const express = require("express");
const path = require("path");
const mysql = require("mysql2");

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

// MySQL Database Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "@sonali123",
    database: "daily_needs",
    allowPublicKeyRetrieval: true
});

db.connect((err) => {
    if (err) {
        console.log("MySQL connection failed:", err.message);
    } else {
        console.log("MySQL Connected Successfully!");
    }
});

// Save Order in MySQL
app.post("/place-order", (req, res) => {

    const { customer, phone, product, quantity, address } = req.body;

    if (!customer || !phone || !product ||
        !quantity || Number(quantity) <= 0 || !address) {

        return res.status(400).json({
            message: "Please fill all details."
        });
    }

    const sql = `
        INSERT INTO orders
        (customer, phone, product, quantity, address)
        VALUES (?, ?, ?, ?, ?)
    `;

    const values = [
        customer,
        phone,
        product,
        Number(quantity),
        address
    ];

    db.query(sql, values, (err, result) => {

        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "Could not save order in MySQL."
            });
        }

        res.json({
            message: "Order saved successfully in MySQL!",
            orderId: result.insertId
        });

    });
});

// Start Server
app.listen(3000, () => {
    console.log("Daily Needs running at http://localhost:3000");
});
