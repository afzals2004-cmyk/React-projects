const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

async function updateDbForAdminAlerts() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || 'root',
        database: process.env.DB_NAME || 'oud_hub_db'
    });

    try {
        console.log('Connected to database.');

        // 1. Add is_viewed column
        const [columns] = await connection.query("SHOW COLUMNS FROM orders LIKE 'is_viewed'");
        if (columns.length === 0) {
            console.log('Adding is_viewed column...');
            await connection.query("ALTER TABLE orders ADD COLUMN is_viewed BOOLEAN DEFAULT FALSE");
            console.log('is_viewed column added.');
        } else {
            console.log('is_viewed column already exists.');
        }

        // 2. Update existing "New Order Received" to "Processing"
        // This fixes the customer view immediately for existing orders
        const [updateResult] = await connection.query(
            "UPDATE orders SET status = 'Processing' WHERE status = 'New Order Received'"
        );
        console.log(`Updated ${updateResult.affectedRows} orders from 'New Order Received' to 'Processing'.`);

        // 3. Mark all existing orders as viewed so admin isn't overwhelmed
        // (Optional: or leave them unviewed if they truly are new. Let's mark them viewed to be clean)
        await connection.query("UPDATE orders SET is_viewed = TRUE");
        console.log('Marked existing orders as viewed.');

    } catch (error) {
        console.error('Error updating database:', error);
    } finally {
        await connection.end();
    }
}

updateDbForAdminAlerts();
