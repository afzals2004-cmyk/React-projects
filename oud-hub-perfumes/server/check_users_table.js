const db = require('./db');

async function checkUsersTable() {
    try {
        const [rows] = await db.query("SHOW TABLES LIKE 'users'");
        if (rows.length > 0) {
            console.log("Table 'users' exists.");
            const [columns] = await db.query("DESCRIBE users");
            console.log("Columns:", columns.map(c => c.Field));
        } else {
            console.log("Table 'users' does NOT exist.");
        }
    } catch (error) {
        console.error("Error checking table:", error);
    } finally {
        process.exit();
    }
}

checkUsersTable();
