
require("dotenv").config();

const bcrypt = require("bcryptjs");
const { pool } = require("../config/db");

async function createOrUpdateAdmin() {
  try {
    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL?.toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !email || !password) {
      throw new Error("Missing admin details in .env");
    }

    if (password.length < 12) {
      throw new Error("Password must contain at least 12 characters.");
    }

    // Hash the password securely
    const hashedPassword = await bcrypt.hash(password, 12);

    // Check whether admin already exists
    const [admins] = await pool.execute(
      "SELECT id FROM admins WHERE email = ?",
      [email]
    );

    if (admins.length > 0) {
      // Update existing admin
      await pool.execute(
        `UPDATE admins
         SET name = ?, password = ?
         WHERE email = ?`,
        [name, hashedPassword, email]
      );

      console.log("Admin already exists.");
      console.log("Admin details and password updated successfully!");
    } else {
      // Create new admin
      await pool.execute(
        `INSERT INTO admins (name, email, password)
         VALUES (?, ?, ?)`,
        [name, email, hashedPassword]
      );

      console.log("Admin account created successfully!");
    }

  } catch (error) {
    console.error("Admin operation failed:", error.message);
  } finally {
    await pool.end();
  }
}

createOrUpdateAdmin();
