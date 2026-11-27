
const express = require("express");
const { pool } = require("../config/db");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Check required fields
    if (
      !name?.trim() ||
      !email?.trim() ||
      !subject?.trim() ||
      !message?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    // Check input lengths
    if (
      name.trim().length > 100 ||
      email.trim().length > 150 ||
      subject.trim().length > 200 ||
      message.trim().length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields exceed the allowed length.",
      });
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Insert into MySQL using parameterized query
    const sql = `
      INSERT INTO contact_messages
      (name, email, subject, message)
      VALUES (?, ?, ?, ?)
    `;

    const values = [
      name.trim(),
      email.trim(),
      subject.trim(),
      message.trim(),
    ];

    const [result] = await pool.execute(sql, values);

    return res.status(201).json({
      success: true,
      message: "Your message has been sent successfully!",
      messageId: result.insertId,
    });

  } catch (error) {
    console.error("Contact API Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to send your message. Please try again.",
    });
  }
});

module.exports = router;
