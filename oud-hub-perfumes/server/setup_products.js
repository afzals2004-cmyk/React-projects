const db = require('./db');
const path = require('path');
const fs = require('fs');

// We need to read the raw data file, but since it's an ES module (export const), we can't require it directly in commonjs easily without babel.
// So I will just copy the data structure here for the seed.
const allProducts = [
    // French Perfumes
    {
        id: 101,
        name: "Parisian Rose",
        category: "French Perfumes",
        price: 130,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop",
        description: "A romantic bouquet of fresh roses from the heart of Paris, blended with subtle notes of vanilla and white musk.",
        accords: ["Rose", "Floral", "Powdery", "Musky"]
    },
    {
        id: 102,
        name: "Eiffel Gold",
        category: "French Perfumes",
        price: 145,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
        description: "An opulent fragrance inspired by the city of lights. Sparkling citrus top notes meet a heart of golden amber.",
        accords: ["Citrus", "Amber", "Woody", "Fresh"]
    },
    {
        id: 103,
        name: "Lavender Mist",
        category: "French Perfumes",
        price: 115,
        image: "https://images.unsplash.com/photo-1523293188086-b15e4af18e6c?q=80&w=800&auto=format&fit=crop",
        description: "Calming lavender fields of Provence captured in a bottle. A fresh, clean scent for everyday elegance.",
        accords: ["Lavender", "Aromatic", "Fresh Spicy", "Herbal"]
    },
    {
        id: 104,
        name: "Champs Élysées",
        category: "French Perfumes",
        price: 160,
        image: "https://images.unsplash.com/photo-1594035910387-fea4779426e9?q=80&w=800&auto=format&fit=crop",
        description: "Sophisticated and chic. A complex blend of jasmine, bergamot, and sandalwood representing the fashion capital.",
        accords: ["White Floral", "Woody", "Citrus", "Sweet"]
    },
    {
        id: 105,
        name: "Versailles Night",
        category: "French Perfumes",
        price: 125,
        image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop",
        description: "Dark, mysterious, and royal. Deep patchouli and iris create an unforgettable evening fragrance.",
        accords: ["Patchouli", "Iris", "Earthy", "Dark"]
    },


    // Middle Eastern Perfumes
    {
        id: 301,
        name: "Royal Oud",
        category: "Middle Eastern Perfumes",
        price: 180,
        image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop",
        description: "The crown jewel of perfumes. Authentic Cambodian oud blended with rare spices.",
        accords: ["Oud", "Woody", "Warm Spicy", "Balsamic"]
    },
    {
        id: 302,
        name: "Desert Amber",
        category: "Middle Eastern Perfumes",
        price: 165,
        image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=800&auto=format&fit=crop",
        description: "Warm and enveloping like the desert sands. Rich amber and vanilla create a comforting aura.",
        accords: ["Amber", "Vanilla", "Powdery", "Sweet"]
    },
    {
        id: 303,
        name: "Sultan's Musk",
        category: "Middle Eastern Perfumes",
        price: 190,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop",
        description: "Powerful and long-lasting. Pure white musk with a touch of floral sweetness.",
        accords: ["Musky", "Powdery", "Floral", "Clean"]
    },
    {
        id: 304,
        name: "Arabian Nights",
        category: "Middle Eastern Perfumes",
        price: 170,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
        description: "Mysterious and enchanting. Frankincense and myrrh weave a tale of ancient traditions.",
        accords: ["Smoky", "Resinous", "Balsamic", "Woody"]
    },
    {
        id: 305,
        name: "Oud Ispahan",
        category: "Middle Eastern Perfumes",
        price: 200,
        image: "https://images.unsplash.com/photo-1523293188086-b15e4af18e6c?q=80&w=800&auto=format&fit=crop",
        description: "A classic combination of rose and oud. Elegant, intense, and absolutely captivating.",
        accords: ["Rose", "Oud", "Floral", "Woody"]
    },


    // New Trending Products
    {
        id: 501,
        name: "Goddess (Burberry)",
        category: "French Perfumes",
        price: 550,
        image: "/goddess_perfume.png",
        description: "The power within. A unique aromatic gourmand fragrance led by a trio of vanillas.",
        accords: ["Vanilla", "Lavender", "Fresh Spicy", "Cacao", "Sweet"]
    },
    {
        id: 502,
        name: "Althaïr (Parfums de Marly)",
        category: "French Perfumes",
        price: 450,
        image: "/althair_perfume.png",
        description: "A modern ode to vanilla, warm and fresh, elegant and sensual.",
        accords: ["Sweet", "Vanilla", "Warm Spicy", "Cinnamon", "Aromatic", "Musky", "Powdery", "Citrus", "Amber", "White Floral"]
    },
    // New Arrivals
    {
        id: 601,
        name: "Imperial Valley",
        category: "Gissah",
        price: 600,
        image: "/imperial_valley_perfume.png",
        description: "An exquisite blend that captures the essence of luxury. For Women and Men.",
        accords: ["Oud", "Leather", "Amber", "Aromatic", "Fresh Spicy"]
    },
    // French Attars
    {
        id: 701,
        name: "Rose de Grasse Oil",
        category: "French Attar",
        price: 85,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop",
        description: "Pure, concentrated essence of Centifolia roses from Grasse. A single drop blooms for hours.",
        accords: ["Rose", "Floral", "Fresh", "Sweet"]
    },
    {
        id: 702,
        name: "L'Oranger Concentré",
        category: "French Attar",
        price: 80,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
        description: "Intense orange blossom absolute with a hint of wild honey.",
        accords: ["White Floral", "Citrus", "Sweet", "Honey"]
    },



    // Middle Eastern Attars
    {
        id: 901,
        name: "Dehn Al Oud Cambodi",
        category: "Middle Eastern Attar",
        price: 250,
        image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=800&auto=format&fit=crop",
        description: "Aged Cambodian oud oil. Dark, woodsy, and incredibly potent.",
        accords: ["Oud", "Woody", "Animalic", "Leathery"]
    },
    {
        id: 902,
        name: "Musk Tahara",
        category: "Middle Eastern Attar",
        price: 60,
        image: "https://images.unsplash.com/photo-1523293188086-b15e4af18e6c?q=80&w=800&auto=format&fit=crop",
        description: "Thick, creamy white musk. The scent of purity and cleanliness.",
        accords: ["Musky", "Powdery", "Clean", "Soap"]
    },


    // Arabic Perfumes
    {
        id: 1101,
        name: "Layali Al Arab",
        category: "Arabic Perfumes",
        price: 160,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
        description: "A mystical blend of saffron, rose, and amber that evokes the magic of Arabian nights.",
        accords: ["Amber", "Rose", "Warm Spicy", "Sweet"]
    },
    {
        id: 1102,
        name: "Oud Malaki",
        category: "Arabic Perfumes",
        price: 195,
        image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop",
        description: "Royal Oud. A commanding fragrance with deep woody notes and a touch of leather.",
        accords: ["Oud", "Leather", "Woody", "Smoky"]
    },

    // Arabic Attars
    {
        id: 1201,
        name: "Mukhallat Emirate",
        category: "Arabic Attar",
        price: 95,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop",
        description: "A traditional Emirati blend of floral oils, saffron, and musk.",
        accords: ["Floral", "Musky", "Spicy", "Oriental"]
    },
    {
        id: 1202,
        name: "Amber Oudh Oil",
        category: "Arabic Attar",
        price: 120,
        image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=800&auto=format&fit=crop",
        description: "Pure, thick amber oil infused with chips of agarwood.",
        accords: ["Amber", "Oud", "Balsamic", "Warm"]
    }
];

async function setupProducts() {
    try {
        console.log('Checking Products Table...');

        // Create table
        await db.query(`
            CREATE TABLE IF NOT EXISTS products (
                id INT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                category VARCHAR(100),
                price DECIMAL(10, 2),
                image TEXT,
                description TEXT,
                accords TEXT,
                in_stock BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('Products table checked/created.');

        // Check if table is empty
        const [rows] = await db.query('SELECT COUNT(*) as count FROM products');
        if (rows[0].count === 0) {
            console.log('Seeding products...');

            for (const product of allProducts) {
                await db.execute(
                    'INSERT INTO products (id, name, category, price, image, description, accords, in_stock) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                    [
                        product.id,
                        product.name,
                        product.category,
                        product.price,
                        product.image,
                        product.description,
                        JSON.stringify(product.accords),
                        true
                    ]
                );
            }
            console.log('Products seeded successfully.');
        } else {
            console.log('Products table already has data. Skipping seed.');
        }

    } catch (error) {
        console.error('Error setting up products:', error);
    } finally {
        process.exit();
    }
}

setupProducts();
