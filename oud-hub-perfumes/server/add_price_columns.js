const db = require('./db');
require('dotenv').config();

async function addPriceColumns() {
    try {
        console.log('Checking for price columns in products table...');

        const [columns] = await db.query(`
            SELECT COLUMN_NAME 
            FROM INFORMATION_SCHEMA.COLUMNS 
            WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'products' AND COLUMN_NAME IN ('price_100ml', 'price_6ml')
        `, [process.env.DB_NAME]);

        const existingColumns = columns.map(c => c.COLUMN_NAME);

        if (!existingColumns.includes('price_100ml')) {
            console.log('Adding price_100ml column...');
            await db.query('ALTER TABLE products ADD COLUMN price_100ml DECIMAL(10, 2) DEFAULT NULL');
        }

        if (!existingColumns.includes('price_6ml')) {
            console.log('Adding price_6ml column...');
            await db.query('ALTER TABLE products ADD COLUMN price_6ml DECIMAL(10, 2) DEFAULT NULL');
        }

        console.log('Schema update complete.');
        process.exit(0);
    } catch (error) {
        console.error('Error updating schema:', error);
        process.exit(1);
    }
}

addPriceColumns();
