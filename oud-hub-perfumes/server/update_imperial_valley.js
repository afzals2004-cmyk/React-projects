const db = require('./db');
require('dotenv').config();

async function updateProduct() {
    try {
        const productName = 'Imperial Valley (Gissah)';
        const newImage = '/imperial_valley_perfume.png';
        const newPrice = 600.00;

        console.log(`Updating '${productName}'...`);

        // Update price (50ml) and image. Keeping 100ml price as is (or should I scale it? User didn't say. Ill leave it as 1222 or update it? User said "change the price to 600", usually implies base price).
        // I will only update the base 'price' and 'image'.

        const [result] = await db.query(
            'UPDATE products SET price = ?, image = ? WHERE name = ?',
            [newPrice, newImage, productName]
        );

        console.log(`Matched ${result.affectedRows} rows. Changed ${result.changedRows} rows.`);
        process.exit(0);
    } catch (error) {
        console.error('Error updating product:', error);
        process.exit(1);
    }
}

updateProduct();
