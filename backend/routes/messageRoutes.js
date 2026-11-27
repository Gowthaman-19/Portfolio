
const express = require("express");
const router = express.Router();

const { pool } = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

// Protect every route in this file
router.use(authMiddleware);

// 1. GET ALL CONTACT MESSAGES
router.get("/", async (req, res) => {
  try {
    const [messages] = await pool.execute(
      `SELECT
        id,
        name,
        email,
        subject,
        message,
        is_read,
        created_at
       FROM contact_messages
       ORDER BY created_at DESC`
    );

    res.status(200).json({
      success: true,
      count: messages.length,
      messages,
    });
  } catch (error) {
    console.error("Fetch messages error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch messages",
    });
  }
});

// 2. MARK MESSAGE AS READ OR UNREAD
router.patch("/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { is_read } = req.body;

    // Validate message ID
    if (!/^\d+$/.test(id) || Number(id) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid message ID",
      });
    }

    // Validate status
    if (typeof is_read !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "is_read must be true or false",
      });
    }

    // Check whether message exists
    const [existing] = await pool.execute(
      "SELECT id FROM contact_messages WHERE id = ?",
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    // Update message status
    await pool.execute(
      "UPDATE contact_messages SET is_read = ? WHERE id = ?",
      [is_read, id]
    );

    res.status(200).json({
      success: true,
      message: "Message status updated successfully",
      is_read,
    });
  } catch (error) {
    console.error("Status update error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update message status",
    });
  }
});

// 3. GET A SINGLE MESSAGE
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID
    if (!/^\d+$/.test(id) || Number(id) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid message ID",
      });
    }

    const [messages] = await pool.execute(
      `SELECT
        id,
        name,
        email,
        subject,
        message,
        is_read,
        created_at
       FROM contact_messages
       WHERE id = ?`,
      [id]
    );

    if (messages.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(200).json({
      success: true,
      message: messages[0],
    });
  } catch (error) {
    console.error("Fetch message error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch message",
    });
  }
});

// 4. DELETE A MESSAGE
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID
    if (!/^\d+$/.test(id) || Number(id) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid message ID",
      });
    }

    const [result] = await pool.execute(
      "DELETE FROM contact_messages WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Message deleted successfully",
    });
  } catch (error) {
    console.error("Delete message error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete message",
    });
  }
});

// Export router
module.exports = router;
