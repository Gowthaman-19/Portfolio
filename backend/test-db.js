const { testConnection, pool } = require("./config/db");

async function runTest() {
    try {
        await testConnection();

        const [rows] = await pool.execute(
            "SHOW TABLES"
        );

        console.log("Available database tables:");

        console.table(rows);

    } catch (error) {
        console.error("Test failed:", error.message);

    } finally {
        await pool.end();
    }
}

runTest();