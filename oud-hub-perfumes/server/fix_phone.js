const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

async function fixPhone() {
    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || 'root',
            database: process.env.DB_NAME || 'oud_hub_perfumes'
        });

        // Update the latest order (id 22) with a dummy phone number
        await connection.execute(`UPDATE orders SET phone = '9876543210' WHERE id = 22`);
        console.log('Updated order 22 with phone number.');

    } catch (error) {
        console.error('Error:', error);
    } finally {
        if (connection) await connection.end();
    }
}

fixPhone();
