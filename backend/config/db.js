
const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

async function testConnection() {
    try {
        const connection = await pool.getConnection();

        console.log("================================");
        console.log("XAMPP MYSQL CONNECTED SUCCESSFULLY!");
        console.log("Database: portfolio_db");
        console.log("================================");

        connection.release();

    } catch (error) {
  console.error("Database Connection Failed!");
  console.error("Error Code:", error.code);
  console.error("Error Message:", error.message);
  throw error;
}x
}

module.exports = { pool, testConnection };
