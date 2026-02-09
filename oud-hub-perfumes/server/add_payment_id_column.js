const db = require('./db');
require('dotenv').config();

async function addPaymentIdColumn() {
    try {
        console.log('Checking for payment_id column in orders table...');

        // precise check if column exists
        const [columns] = await db.query(`
            SELECT COLUMN_NAME 
            FROM INFORMATION_SCHEMA.COLUMNS 
            WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'orders' AND COLUMN_NAME = 'payment_id'
        `, [process.env.DB_NAME]);

        if (columns.length > 0) {
            console.log('Column payment_id already exists.');
        } else {
            console.log('Adding payment_id column...');
            await db.query('ALTER TABLE orders ADD COLUMN payment_id VARCHAR(255) DEFAULT NULL');
            console.log('Successfully added payment_id column.');
        }

        process.exit(0);
    } catch (error) {
        console.error('Error updating schema:', error);
        process.exit(1);
    }
}

addPaymentIdColumn();
