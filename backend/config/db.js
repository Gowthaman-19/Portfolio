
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
  queueLimit: 0,
});

async function testConnection() {
  try {
    console.log("Checking database configuration...");
    console.log("DB_HOST exists:", Boolean(process.env.DB_HOST));
    console.log("DB_PORT exists:", Boolean(process.env.DB_PORT));
    console.log("DB_USER exists:", Boolean(process.env.DB_USER));
    console.log("DB_PASSWORD exists:", Boolean(process.env.DB_PASSWORD));
    console.log("DB_NAME exists:", Boolean(process.env.DB_NAME));

    const connection = await pool.getConnection();

    console.log("================================");
    console.log("RAILWAY MYSQL CONNECTED SUCCESSFULLY!");
    console.log("================================");

    connection.release();
  } catch (error) {
    console.error("Database Connection Failed!");
    console.error("Error Code:", error.code);
    console.error("Error Message:", error.message);
    throw error;
  }
}

module.exports = { pool, testConnection };
