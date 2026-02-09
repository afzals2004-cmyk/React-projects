const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

async function addStatusColumn() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || 'root',
        database: process.env.DB_NAME || 'oud_hub_db'
    });

    try {
        console.log('Connected to database.');

        // Check if column exists
        const [columns] = await connection.query("SHOW COLUMNS FROM orders LIKE 'status'");

        if (columns.length === 0) {
            console.log('Adding status column to orders table...');
            await connection.query("ALTER TABLE orders ADD COLUMN status VARCHAR(50) DEFAULT 'New Order Received'");
            console.log('Column added successfully.');
        } else {
            console.log('Column status already exists.');
            // Optional: Update default if needed, but usually safer to just leave it
            await connection.query("ALTER TABLE orders ALTER COLUMN status SET DEFAULT 'New Order Received'");
            console.log('Ensure default value is set.');
        }

        // Update existing NULL statuses
        await connection.query("UPDATE orders SET status = 'New Order Received' WHERE status IS NULL OR status = ''");
        console.log('Updated existing orders with missing status.');

    } catch (error) {
        console.error('Error updating table:', error);
    } finally {
        await connection.end();
    }
}

addStatusColumn();
