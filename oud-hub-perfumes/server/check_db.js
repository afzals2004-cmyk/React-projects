const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

async function checkDb() {
    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || 'root',
            database: process.env.DB_NAME || 'oud_hub_perfumes'
        });

        console.log('Connected to database.');

        // Check columns
        const [columns] = await connection.execute(`SHOW COLUMNS FROM orders`);
        console.log('Columns:', columns.map(c => c.Field));

        // Check latest order
        const [rows] = await connection.execute(`SELECT * FROM orders ORDER BY id DESC LIMIT 1`);
        console.log('Latest Order:', rows[0]);

    } catch (error) {
        console.error('Error:', error);
    } finally {
        if (connection) await connection.end();
    }
}

checkDb();
