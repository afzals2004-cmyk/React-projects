const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

async function updateTable() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || 'root',
        database: process.env.DB_NAME || 'oud_hub_db'
    });

    try {
        console.log('Connected to database.');

        // Check if column exists
        const [columns] = await connection.query("SHOW COLUMNS FROM orders LIKE 'source'");

        if (columns.length === 0) {
            console.log('Adding source column to orders table...');
            await connection.query("ALTER TABLE orders ADD COLUMN source VARCHAR(50) DEFAULT 'Online'");
            console.log('Column added successfully.');
        } else {
            console.log('Column source already exists.');
        }

    } catch (error) {
        console.error('Error updating table:', error);
    } finally {
        await connection.end();
    }
}

updateTable();
