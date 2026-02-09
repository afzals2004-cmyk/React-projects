const db = require('./db');
require('dotenv').config();

const products = [
    {
        name: 'Combodian Oud',
        category: 'Arabic Perfumes',
        price: 1449.00, // 50ml
        price_100ml: Math.round(1449 * 1.8), // Auto-calc or custom? User didn't specify. Using standard multiplier.
        description: "A rare and sophisticated scent derived from the finest Cambodian Agarwood. Deep, woody, and slightly sweet with earthy undertones. A fragrance of royalty.",
        accords: JSON.stringify(["Oud", "Earthy", "Woody", "Sweet", "Balsamic"]),
        image: '/imperial_valley_perfume.png', // Placeholder
        in_stock: true
    },
    {
        name: 'Combodian Oud (Attar)',
        category: 'Arabic Attar',
        price: 800.00, // 12ml
        price_6ml: Math.round(800 * 0.6), // Standard multiplier
        description: "Pure, concentrated Cambodian Oud oil. A single drop offers a long-lasting, complex aroma of aged wood and sweet resin. Traditional luxury.",
        accords: JSON.stringify(["Oud", "Resinous", "Warm", "Intense", "Smoky"]),
        image: '/imperial_valley_perfume.png', // Placeholder
        in_stock: true
    }
];

async function insertItems() {
    try {
        console.log('Inserting Combodian Oud products...');
        for (const p of products) {
            const [result] = await db.execute(
                'INSERT INTO products (name, category, price, price_100ml, price_6ml, description, accords, image, in_stock) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
                [p.name, p.category, p.price, p.price_100ml || null, p.price_6ml || null, p.description, p.accords, p.image, p.in_stock]
            );
            console.log(`Inserted '${p.name}' with ID: ${result.insertId}`);
        }
        process.exit(0);
    } catch (error) {
        console.error('Error inserting:', error);
        process.exit(1);
    }
}

insertItems();
