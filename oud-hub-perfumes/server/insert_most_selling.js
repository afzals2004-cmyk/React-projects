const db = require('./db');
require('dotenv').config();

const newProducts = [
    {
        name: 'Imperial Valley (Gissah)',
        category: 'Gissah',
        price: 566, // 50ml price
        price_100ml: 1222,
        description: 'An exquisite blend that captures the essence of luxury. Notes of oud, leather, and fresh spice.',
        in_stock: true,
        image: '/imperial_valley_premium.png' // Placeholder until generation
    },
    {
        name: 'Musk Vanilla',
        category: 'French Perfumes',
        price: 599, // 50ml price
        price_100ml: 1999,
        description: 'A soft, enchanting blend of creamy vanilla and white musk. Pure elegance.',
        in_stock: true,
        image: '/musk_vanilla_premium.png'
    },
    {
        name: '9pm Rebel',
        category: 'French Perfumes',
        price: 456, // 50ml price
        price_100ml: 1099,
        description: 'A bold, rebellious scent for the night. Spicy, sweet, and unforgettable.',
        in_stock: true,
        image: '/9pm_rebel_premium.png'
    }
];

async function insertProducts() {
    try {
        console.log('Inserting new products...');
        const insertedIds = [];

        for (const p of newProducts) {
            // Check if exists to avoid duplicates (by name)
            const [existing] = await db.query('SELECT id FROM products WHERE name = ?', [p.name]);

            if (existing.length > 0) {
                console.log(`Product '${p.name}' already exists with ID: ${existing[0].id}. Updating prices...`);
                await db.query(
                    'UPDATE products SET price = ?, price_100ml = ?, category = ?, description = ? WHERE id = ?',
                    [p.price, p.price_100ml, p.category, p.description, existing[0].id]
                );
                insertedIds.push(existing[0].id);
            } else {
                const [result] = await db.execute(
                    'INSERT INTO products (name, category, price, price_100ml, description, in_stock, image) VALUES (?, ?, ?, ?, ?, ?, ?)',
                    [p.name, p.category, p.price, p.price_100ml, p.description, p.in_stock, p.image]
                );
                console.log(`Inserted '${p.name}' with ID: ${result.insertId}`);
                insertedIds.push(result.insertId);
            }
        }

        console.log('Inserted Product IDs:', insertedIds);
    } catch (error) {
        console.error('Error inserting products:', error);
    } finally {
        process.exit();
    }
}

insertProducts();
