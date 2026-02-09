const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

async function updateOrdersTable() {
    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || 'root',
            database: process.env.DB_NAME || 'oud_hub_perfumes'
        });

        console.log('Connected to database.');

        // Add tracking_number column
        try {
            await connection.execute(`
                ALTER TABLE orders
                ADD COLUMN tracking_number VARCHAR(255) DEFAULT NULL
            `);
            console.log('Added tracking_number column.');
        } catch (error) {
            if (error.code === 'ER_DUP_FIELDNAME') {
                console.log('tracking_number column already exists.');
            } else {
                throw error;
            }
        }

        // Add courier_name column
        try {
            await connection.execute(`
                ALTER TABLE orders
                ADD COLUMN courier_name VARCHAR(255) DEFAULT NULL
            `);
            console.log('Added courier_name column.');
        } catch (error) {
            if (error.code === 'ER_DUP_FIELDNAME') {
                console.log('courier_name column already exists.');
            } else {
                throw error;
            }
        }

        console.log('Database schema updated successfully.');

    } catch (error) {
        console.error('Error updating database:', error);
    } finally {
        if (connection) await connection.end();
    }
}

updateOrdersTable();
