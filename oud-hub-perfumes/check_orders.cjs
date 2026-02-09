const db = require('./server/db');

async function checkOrders() {
    try {
        const [rows] = await db.query('SELECT id, email, total_amount, created_at FROM orders ORDER BY created_at DESC LIMIT 5');
        console.log('--- Latest 5 Orders ---');
        console.table(rows);
        process.exit(0);
    } catch (error) {
        console.error('Error fetching orders:', error);
        process.exit(1);
    }
}

checkOrders();
