const db = require('./db');
require('dotenv').config();

const updates = [
    {
        id: 1203, // Imperial Valley
        description: "A majestic fragrance that embodies power and refinement. Opening with fresh Italian Bergamot and spicy Pink Pepper, it evolves into a heart of rich Leather and Amber, resting on a base of precious Oud and Musk. A true masterpiece for those who command attention.",
        accords: JSON.stringify(["Oud", "Leather", "Amber", "Fresh Spicy", "Citrus"])
    },
    {
        id: 1204, // Musk Vanilla
        description: "An ethereal blend that captures the purity of White Musk and the warmth of Madagascar Vanilla. This fragrance wraps you in a soft, comforting embrace, enhanced by subtle floral undertones of Jasmine and Lily. Gentle, sophisticated, and utterly captivating.",
        accords: JSON.stringify(["Vanilla", "White Musk", "Powdery", "Floral", "Sweet"])
    },
    {
        id: 1205, // 9pm Rebel
        description: "Dare to be different with 9pm Rebel. A bold explosion of Bergamot and Cinnamon leads into a seductive heart of Orange Blossom and Nutmeg. The dry down reveals a dark, mysterious blend of Amber, Patchouli, and Tonka Bean. Perfect for the night.",
        accords: JSON.stringify(["Warm Spicy", "Amber", "Sweet", "Fruity", "Woody"])
    }
];

async function updateDetails() {
    try {
        console.log('Updating product details...');
        for (const u of updates) {
            console.log(`Updating ID ${u.id}...`);
            await db.query(
                'UPDATE products SET description = ?, accords = ? WHERE id = ?',
                [u.description, u.accords, u.id]
            );
        }
        console.log('Update complete.');
        process.exit(0);
    } catch (error) {
        console.error('Error updating details:', error);
        process.exit(1);
    }
}

updateDetails();
